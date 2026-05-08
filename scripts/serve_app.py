#!/usr/bin/env python3
"""Serve the SolarGap web app with a small GeoAdmin API proxy."""

from __future__ import annotations

import argparse
import json
import sys
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WEB_ROOT = ROOT / "web"
API_ENDPOINT = "https://api3.geo.admin.ch/rest/services/ech/MapServer/identify"
SOLAR_ROOFS = "ch.bfe.solarenergie-eignung-daecher"
POWER_PLANTS = "ch.bfe.elektrizitaetsproduktionsanlagen"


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
    with urllib.request.urlopen(f"{API_ENDPOINT}?{params}", timeout=45) as response:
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


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WEB_ROOT), **kwargs)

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
            roof_features = fetch_layer(SOLAR_ROOFS, bbox, limit)
            plant_features = fetch_layer(POWER_PLANTS, bbox, limit)
            payload = {
                "source": "GeoAdmin identify API",
                "bbox": bbox,
                "layers": {
                    SOLAR_ROOFS: roof_features,
                    POWER_PLANTS: plant_features,
                },
                "summary": summary_for(roof_features, plant_features),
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
