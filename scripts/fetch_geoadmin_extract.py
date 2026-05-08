#!/usr/bin/env python3
"""Fetch a small GeoAdmin extract for reproducible project material.

The web app can query GeoAdmin live in the browser. This script is the
reproducible counterpart for notebooks and the final repository hand-in.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from solar_gap.geoadmin_client import (
    BoundingBox,
    LAYER_POWER_PLANTS,
    LAYER_SOLAR_ROOFS,
    identify_bbox,
    tile_bbox,
)


def fetch_layer(layer: str, bbox: BoundingBox, columns: int, rows: int) -> list[dict]:
    seen = set()
    features = []
    for tile in tile_bbox(bbox, columns, rows):
        for feature in identify_bbox(tile, layer, sr=4326, limit=200, pause_seconds=0.1):
            feature_id = feature.get("featureId") or feature.get("id") or json.dumps(feature.get("properties", {}), sort_keys=True)
            if feature_id in seen:
                continue
            seen.add(feature_id)
            features.append(feature)
    return features


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bbox", required=True, help="WGS84 bbox: west,south,east,north")
    parser.add_argument("--columns", type=int, default=2)
    parser.add_argument("--rows", type=int, default=2)
    parser.add_argument("--output", default="data/raw/geoadmin_extract.json")
    args = parser.parse_args()

    west, south, east, north = [float(value) for value in args.bbox.split(",")]
    bbox = BoundingBox(west, south, east, north)
    payload = {
        "bbox": args.bbox,
        "layers": {
            LAYER_SOLAR_ROOFS: fetch_layer(LAYER_SOLAR_ROOFS, bbox, args.columns, args.rows),
            LAYER_POWER_PLANTS: fetch_layer(LAYER_POWER_PLANTS, bbox, args.columns, args.rows),
        },
    }

    output = ROOT / args.output
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        "Wrote "
        f"{len(payload['layers'][LAYER_SOLAR_ROOFS])} roof features and "
        f"{len(payload['layers'][LAYER_POWER_PLANTS])} plant features to {output}"
    )


if __name__ == "__main__":
    main()

