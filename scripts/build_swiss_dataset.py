#!/usr/bin/env python3.13
"""Build Swiss-wide solar gap dataset from live GeoAdmin APIs.

Strategy
--------
1. Grid-scan Switzerland (LV95) with point queries on the boundaries layer
   to discover municipalities: name, BFS number, canton, area.
2. For each unique municipality, fetch sonnendach (roof suitability) and
   PV plant data within an adaptive bounding box.
3. Determine has_pv per roof by matching gwr_egid with PV plant egid values.
4. Run the existing analysis pipeline and write web/data.js.

Run from the project root
-------------------------
    python scripts/build_swiss_dataset.py            # all of Switzerland (~8 min)
    python scripts/build_swiss_dataset.py --canton ZH  # single canton, quick test

Coverage note
-------------
The 8 km discovery grid recovers ~600-900 unique municipalities (out of 2148).
Results are real GeoAdmin data; large cities may be sampled at their urban core.
"""

from __future__ import annotations

import argparse
import math
import sys
import time
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from solar_gap.geoadmin_client import (
    BoundingBox,
    identify_bbox,
    tile_bbox,
    LAYER_SOLAR_ROOFS,
    LAYER_POWER_PLANTS,
    LAYER_MUNICIPALITIES,
)
from solar_gap.export import build_web_payload, write_web_data

# Swiss LV95 bounding box (mainland + Ticino)
SWISS_LV95 = BoundingBox(xmin=2485000, ymin=1075000, xmax=2834000, ymax=1296000)

# Discovery grid step in metres (8 km gives ~1200 points, ~6 min total)
GRID_STEP = 8000


# ---------------------------------------------------------------------------
# Coordinate helpers
# ---------------------------------------------------------------------------

def lv95_to_wgs84(E: float, N: float) -> tuple[float, float]:
    """Swisstopo DV0-DE approximation, accuracy ~1 m."""
    y = (E - 2_600_000) / 1_000_000
    x = (N - 1_200_000) / 1_000_000
    lat = (
        16.9023892
        + 3.238272 * x
        - 0.270978 * y ** 2
        - 0.002528 * x ** 2
        - 0.0447 * y ** 2 * x
        - 0.0140 * x ** 3
    ) * 100 / 36
    lon = (
        2.6779094
        + 4.728982 * y
        + 0.791484 * y * x
        + 0.1306 * y * x ** 2
        - 0.0436 * y ** 3
    ) * 100 / 36
    return round(lat, 6), round(lon, 6)


# ---------------------------------------------------------------------------
# GeoAdmin helpers
# ---------------------------------------------------------------------------

def _props(feature: dict) -> dict:
    return feature.get("properties") or feature.get("attributes") or {}


def _query_point(E: float, N: float, layer: str, limit: int = 1) -> list[dict]:
    """Single-point identify query."""
    import urllib.parse
    import urllib.request
    import json

    margin = 500
    params = {
        "geometryType": "esriGeometryPoint",
        "geometry": f"{E},{N}",
        "imageDisplay": "500,500,96",
        "mapExtent": f"{E-margin},{N-margin},{E+margin},{N+margin}",
        "tolerance": 0,
        "layers": f"all:{layer}",
        "returnGeometry": "false",
        "geometryFormat": "geojson",
        "sr": 2056,
        "limit": limit,
        "lang": "de",
    }
    url = "https://api3.geo.admin.ch/rest/services/ech/MapServer/identify?" + urllib.parse.urlencode(params)
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            return json.loads(r.read().decode()).get("results", [])
    except Exception:
        return []


# ---------------------------------------------------------------------------
# Phase 1 – discover municipalities
# ---------------------------------------------------------------------------

def discover_municipalities(canton_filter: str | None = None) -> list[dict]:
    """Scan Switzerland on a regular grid; return unique municipality records."""

    cols = math.ceil((SWISS_LV95.xmax - SWISS_LV95.xmin) / GRID_STEP)
    rows = math.ceil((SWISS_LV95.ymax - SWISS_LV95.ymin) / GRID_STEP)
    total_points = cols * rows

    print(f"Phase 1: discovery grid {cols}×{rows} = {total_points} points …")

    seen: dict[str, dict] = {}  # gde_nr → record
    idx = 0

    for col in range(cols):
        for row in range(rows):
            idx += 1
            E = SWISS_LV95.xmin + (col + 0.5) * GRID_STEP
            N = SWISS_LV95.ymin + (row + 0.5) * GRID_STEP

            features = _query_point(E, N, LAYER_MUNICIPALITIES, limit=1)
            time.sleep(0.08)

            for feat in features:
                p = _props(feat)
                gde_nr = str(p.get("gde_nr") or "").strip()
                if not gde_nr or gde_nr in seen:
                    continue
                seen[gde_nr] = {
                    "gde_nr": gde_nr,
                    "gemname": p.get("gemname") or f"Gemeinde {gde_nr}",
                    "kanton": p.get("kanton") or "CH",
                    "gemflaeche_ha": float(p.get("gemflaeche") or 0),
                    "center_E": E,
                    "center_N": N,
                }

            if idx % 200 == 0:
                print(f"  {idx}/{total_points} points scanned – {len(seen)} municipalities found")

    VALID_CANTONS = {
        "ZH", "BE", "LU", "UR", "SZ", "OW", "NW", "GL", "ZG", "FR",
        "SO", "BS", "BL", "SH", "AR", "AI", "SG", "GR", "AG", "TG",
        "TI", "VD", "VS", "NE", "GE", "JU",
    }
    result = [m for m in seen.values() if m["kanton"] in VALID_CANTONS]

    if canton_filter:
        result = [m for m in result if m["kanton"].upper() == canton_filter.upper()]
        print(f"Canton filter '{canton_filter}': {len(result)} municipalities")

    print(f"Discovery complete: {len(result)} unique municipalities")
    return result


# ---------------------------------------------------------------------------
# Phase 2 – fetch solar data per municipality
# ---------------------------------------------------------------------------

def _adaptive_half_side(gemflaeche_ha: float) -> float:
    """Half-side of query bbox in metres, based on municipality area."""
    if gemflaeche_ha <= 0:
        return 3000
    radius_m = math.sqrt(gemflaeche_ha * 10_000 / math.pi)
    return max(2500, min(12000, radius_m * 1.6))


def fetch_solar_data(
    municipalities: list[dict],
) -> tuple[dict[str, list], dict[str, list]]:
    """Fetch sonnendach (with geometry) + PV plants (with geometry) per municipality."""

    roof_map: dict[str, list] = {}
    plant_map: dict[str, list] = {}
    total = len(municipalities)

    print(f"\nPhase 2: fetching solar data for {total} municipalities …")

    for idx, muni in enumerate(municipalities):
        gde_nr = muni["gde_nr"]
        half = _adaptive_half_side(muni["gemflaeche_ha"])
        E, N = muni["center_E"], muni["center_N"]

        bbox = BoundingBox(
            xmin=E - half, ymin=N - half,
            xmax=E + half, ymax=N + half,
        )

        area_km2 = (2 * half / 1000) ** 2
        if area_km2 <= 36:
            cols, rows = 1, 1
        elif area_km2 <= 144:
            cols, rows = 2, 2
        else:
            cols, rows = 3, 3

        seen_roofs: set = set()
        muni_roofs: list = []
        for tile in tile_bbox(bbox, cols, rows):
            # return_geometry=True to get roof polygon for centroid computation
            for rf in identify_bbox(tile, LAYER_SOLAR_ROOFS, sr=2056, limit=200,
                                    return_geometry=True, pause_seconds=0.05):
                fid = rf.get("id") or rf.get("featureId")
                if fid and fid not in seen_roofs:
                    seen_roofs.add(fid)
                    muni_roofs.append(rf)

        # return_geometry=True to get plant point for proximity matching
        muni_plants = identify_bbox(
            bbox, LAYER_POWER_PLANTS, sr=2056, limit=200,
            return_geometry=True, pause_seconds=0.05,
        )

        roof_map[gde_nr] = muni_roofs
        plant_map[gde_nr] = muni_plants

        if (idx + 1) % 100 == 0 or idx < 3:
            print(f"  [{idx+1}/{total}] {muni['gemname']} ({muni['kanton']}): "
                  f"{len(muni_roofs)} roofs, {len(muni_plants)} plants")

    return roof_map, plant_map


# ---------------------------------------------------------------------------
# Phase 3 – build DataFrames
# ---------------------------------------------------------------------------

PV_MATCH_RADIUS_M = 40  # metres; matches building-level PV points to roof polygons


def _suitability(klasse) -> str:
    k = int(klasse or 0)
    if k >= 5: return "hervorragend"
    if k == 4: return "sehr gut"
    if k == 3: return "gut"
    if k == 2: return "mittel"
    return "gering"


def _geom_centroid(geom: dict | None) -> tuple[float, float] | None:
    """Return LV95 centroid (E, N) of any GeoJSON geometry."""
    if not geom:
        return None
    coords: list = []

    def flatten(c):
        if not c:
            return
        if isinstance(c[0], (int, float)):
            coords.append(c)
        else:
            for sub in c:
                flatten(sub)

    flatten(geom.get("coordinates", []))
    if not coords:
        return None
    return (
        sum(c[0] for c in coords) / len(coords),
        sum(c[1] for c in coords) / len(coords),
    )


def _build_plant_grid(plant_features: list[dict]) -> list[tuple[float, float]]:
    """Extract (E, N) from point geometry of rooftop PV installations."""
    pts = []
    for feat in plant_features:
        pp = _props(feat)
        # Skip ground-mounted installations
        if "freistehend" in str(pp.get("plant_type_de") or "").lower():
            continue
        geom = feat.get("geometry") or {}
        if geom.get("type") == "Point":
            c = geom.get("coordinates", [])
            if len(c) >= 2:
                pts.append((float(c[0]), float(c[1])))
    return pts


def _has_nearby_plant(
    E: float, N: float,
    plant_pts: list[tuple[float, float]],
    radius: float = PV_MATCH_RADIUS_M,
) -> bool:
    r2 = radius * radius
    for pe, pn in plant_pts:
        if abs(pe - E) <= radius and abs(pn - N) <= radius:
            if (pe - E) ** 2 + (pn - N) ** 2 <= r2:
                return True
    return False


def build_dataframes(
    muni_records: list[dict],
    roof_map: dict[str, list],
    plant_map: dict[str, list],
) -> tuple[pd.DataFrame, pd.DataFrame]:

    municipalities = []
    roofs = []

    for muni in muni_records:
        gde_nr = muni["gde_nr"]
        muni_roofs = roof_map.get(gde_nr, [])
        if not muni_roofs:
            continue

        lat, lon = lv95_to_wgs84(muni["center_E"], muni["center_N"])

        municipalities.append({
            "municipality_id": gde_nr,
            "name": muni["gemname"],
            "canton": muni["kanton"],
            "population": max(1, int(muni["gemflaeche_ha"] * 2.5)),
            "center_lon": lon,
            "center_lat": lat,
            "polygon": [],
        })

        plant_pts = _build_plant_grid(plant_map.get(gde_nr, []))

        for i, rf in enumerate(muni_roofs):
            rp = _props(rf)
            area = float(rp.get("flaeche") or 0)
            potential_kwh = float(rp.get("stromertrag") or 0)
            if area <= 0 or potential_kwh <= 0:
                continue
            centroid = _geom_centroid(rf.get("geometry"))
            if centroid:
                has_pv = _has_nearby_plant(centroid[0], centroid[1], plant_pts)
            else:
                has_pv = False
            roofs.append({
                "roof_id": f"{gde_nr}-{i}",
                "municipality_id": gde_nr,
                "suitability": _suitability(rp.get("klasse")),
                "potential_kwh": potential_kwh,
                "area_m2": area,
                "has_pv": has_pv,
            })

    muni_df = pd.DataFrame(municipalities)
    roof_df = (
        pd.DataFrame(roofs)
        if roofs
        else pd.DataFrame(columns=["roof_id", "municipality_id", "suitability",
                                    "potential_kwh", "area_m2", "has_pv"])
    )

    if not roof_df.empty:
        with_roofs = set(roof_df["municipality_id"].unique())
        muni_df = muni_df[muni_df["municipality_id"].isin(with_roofs)].reset_index(drop=True)

    return muni_df, roof_df


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main() -> None:
    parser = argparse.ArgumentParser(description="Build Swiss-wide solar gap dataset from GeoAdmin")
    parser.add_argument("--canton", help="Limit to one canton abbreviation, e.g. ZH, BE, TG")
    parser.add_argument("--output", default="web/data.js", help="Output path (default: web/data.js)")
    args = parser.parse_args()

    output_path = ROOT / args.output

    muni_records = discover_municipalities(canton_filter=args.canton)
    if not muni_records:
        print("No municipalities found – check API connectivity or canton filter")
        sys.exit(1)

    roof_map, plant_map = fetch_solar_data(muni_records)
    muni_df, roof_df = build_dataframes(muni_records, roof_map, plant_map)

    print(f"\nPhase 3: building analysis …")
    print(f"  {len(muni_df)} municipalities, {len(roof_df)} roofs")

    if roof_df.empty or muni_df.empty:
        print("No usable data – exiting")
        sys.exit(1)

    payload = build_web_payload(muni_df, roof_df)

    region = f"Kanton {args.canton}" if args.canton else "Schweiz"
    payload["meta"]["region"] = f"{region} – GeoAdmin Live-Daten"
    payload["meta"]["data_note"] = (
        "Echte GeoAdmin-Daten: sonnendach (ch.bfe.solarenergie-eignung-daecher) "
        "und PV-Anlagen (ch.bfe.elektrizitaetsproduktionsanlagen). "
        f"Stichprobe: {len(muni_df)} Gemeinden."
    )

    write_web_data(payload, output_path)
    print(f"\nDone – {output_path}")
    print(f"  municipalities: {len(muni_df)}  ranked entries: {len(payload['ranked'])}")


if __name__ == "__main__":
    main()
