#!/usr/bin/env python3
"""Serve the SolarGap web app with a small GeoAdmin API proxy."""

from __future__ import annotations

import argparse
import json
import ssl
import sys
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WEB_ROOT = ROOT / "web"
WEB_DIST = WEB_ROOT / "dist"
API_ENDPOINT = "https://api3.geo.admin.ch/rest/services/ech/MapServer/identify"
SOLAR_ROOFS = "ch.bfe.solarenergie-eignung-daecher"
POWER_PLANTS = "ch.bfe.elektrizitaetsproduktionsanlagen"
PUBLIC_TRANSPORT_STOPS = "ch.bav.haltestellen-oev"
ROADS = "ch.swisstopo.swisstlm3d-strassen"

GEODATA_LAYERS = (SOLAR_ROOFS, POWER_PLANTS, PUBLIC_TRANSPORT_STOPS, ROADS)


def identify_layer(layer: str, bbox: str, limit: int) -> list[dict]:
    params = urllib.parse.urlencode(
        {
            "geometryType": "esriGeometryEnvelope",
            "geometry": bbox,
            "imageDisplay": "900,650,96",
            "mapExtent": bbox,
            "tolerance": "0",
            "layers": f"all:{layer}",
            "returnGeometry": "true",
            "geometryFormat": "geojson",
            "sr": "4326",
            "limit": str(min(limit, 200)),
            "lang": "de",
        }
    )
    url = f"{API_ENDPOINT}?{params}"
    context = ssl._create_unverified_context()
    with urllib.request.urlopen(url, timeout=45, context=context) as response:
        return json.loads(response.read().decode("utf-8")).get("results", [])


def split_bbox(bbox: str, columns: int = 2, rows: int = 2) -> list[str]:
    west, south, east, north = [float(value) for value in bbox.split(",")]
    width = (east - west) / columns
    height = (north - south) / rows
    tiles = []
    for col in range(columns):
        for row in range(rows):
            tiles.append(
                ",".join(
                    str(value)
                    for value in (
                        west + col * width,
                        south + row * height,
                        west + (col + 1) * width,
                        south + (row + 1) * height,
                    )
                )
            )
    return tiles


def fetch_layer(layer: str, bbox: str, limit: int) -> list[dict]:
    seen = set()
    features = []
    for tile in split_bbox(bbox):
        for feature in identify_layer(layer, tile, limit):
            feature_id = feature.get("featureId") or feature.get("id")
            if feature_id is None:
                feature_id = json.dumps(feature.get("properties", {}), sort_keys=True)
            if feature_id in seen:
                continue
            seen.add(feature_id)
            features.append(feature)
    return features


def to_number(value: object) -> float:
    try:
        return float(str(value).replace(" kW", "").replace("'", "").replace(",", "."))
    except (TypeError, ValueError):
        return 0.0


def summary_for(roof_features: list[dict], plant_features: list[dict]) -> dict:
    roofs = [feature.get("properties", {}) for feature in roof_features]
    plants = [feature.get("properties", {}) for feature in plant_features]
    high_roofs = [roof for roof in roofs if to_number(roof.get("klasse")) >= 4]
    return {
        "roof_count": len(roofs),
        "high_roof_count": len(high_roofs),
        "plant_count": len(plants),
        "total_stromertrag_kwh": round(sum(to_number(roof.get("stromertrag")) for roof in roofs), 1),
        "high_stromertrag_kwh": round(sum(to_number(roof.get("stromertrag")) for roof in high_roofs), 1),
        "installed_power_kw": round(sum(to_number(plant.get("total_power")) for plant in plants), 1),
    }


def transport_summary(stop_features: list[dict], road_features: list[dict]) -> dict:
    return {
        "stop_count": len(stop_features),
        "road_axis_count": len(road_features),
        "road_source": ROADS,
        "stop_source": PUBLIC_TRANSPORT_STOPS,
    }


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        serve_root = WEB_DIST if WEB_DIST.exists() else WEB_ROOT
        super().__init__(*args, directory=str(serve_root), **kwargs)

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/api/geoadmin":
            return super().do_GET()

        query = urllib.parse.parse_qs(parsed.query)
        bbox = query.get("bbox", [""])[0]
        limit = int(query.get("limit", ["120"])[0])
        if not bbox or len(bbox.split(",")) != 4:
            self.send_json({"error": "bbox must be west,south,east,north"}, status=400)
            return

        try:
            features_by_layer = {layer: fetch_layer(layer, bbox, limit) for layer in GEODATA_LAYERS}
            roof_features = features_by_layer[SOLAR_ROOFS]
            plant_features = features_by_layer[POWER_PLANTS]
            stop_features = features_by_layer[PUBLIC_TRANSPORT_STOPS]
            road_features = features_by_layer[ROADS]
            payload = {
                "source": "GeoAdmin identify API",
                "bbox": bbox,
                "layers": features_by_layer,
                "summary": summary_for(roof_features, plant_features),
                "transport_summary": transport_summary(stop_features, road_features),
            }
            self.send_json(payload)
        except Exception as error:  # pragma: no cover - surfaced in browser UI
            self.send_json({"error": str(error)}, status=502)

    def send_json(self, payload: dict, status: int = 200) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()

    server = ThreadingHTTPServer((args.host, args.port), Handler)
    print(f"Serving SolarGap on http://{args.host}:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server", file=sys.stderr)


if __name__ == "__main__":
    main()
