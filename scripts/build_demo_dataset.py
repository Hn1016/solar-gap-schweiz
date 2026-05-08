#!/usr/bin/env python3
"""Build deterministic demo CSVs and the web app data bundle."""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from solar_gap.demo_data import build_demo_data, write_demo_csv
from solar_gap.export import build_web_payload, write_web_data


def main() -> None:
    municipalities, roofs = build_demo_data()
    write_demo_csv(ROOT / "data" / "demo")
    write_web_data(build_web_payload(municipalities, roofs), ROOT / "web" / "data.js")
    print("Demo data written to data/demo and web/data.js")


if __name__ == "__main__":
    main()

