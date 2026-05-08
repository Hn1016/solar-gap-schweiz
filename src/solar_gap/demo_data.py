"""Deterministic Swiss-style demo data for the web app.

The coordinates are simplified municipality footprints in WGS84 around the
Thurgau region. They are not official boundaries, but they let the app, tests,
and presentation run before a full GeoAdmin extract is downloaded.
"""

from __future__ import annotations

import math
import random
from pathlib import Path

import pandas as pd


MUNICIPALITIES = [
    ("tg-frauenfeld", "Frauenfeld", "TG", 48300, 8.86, 47.56, 0.075, 0.045),
    ("tg-kreuzlingen", "Kreuzlingen", "TG", 23000, 9.18, 47.65, 0.060, 0.035),
    ("tg-weinfelden", "Weinfelden", "TG", 11800, 9.11, 47.57, 0.055, 0.035),
    ("tg-amriswil", "Amriswil", "TG", 14400, 9.30, 47.55, 0.055, 0.040),
    ("tg-arbon", "Arbon", "TG", 15700, 9.43, 47.52, 0.050, 0.035),
    ("tg-romanshorn", "Romanshorn", "TG", 11600, 9.38, 47.57, 0.045, 0.030),
    ("tg-aadorf", "Aadorf", "TG", 9400, 8.90, 47.49, 0.055, 0.040),
    ("tg-sirnach", "Sirnach", "TG", 8100, 8.99, 47.46, 0.050, 0.035),
]

SUITABILITY = ["hervorragend", "sehr gut", "gut", "mittel", "gering"]
ASPECTS = [
    ("Süd", 180),
    ("Südost", 135),
    ("Südwest", 225),
    ("Ost", 90),
    ("West", 270),
    ("Nordost", 45),
    ("Nordwest", 315),
    ("Nord", 0),
]
ORIENTATION_FACTOR = {
    "Süd": 1.00,
    "Südost": 0.94,
    "Südwest": 0.94,
    "Ost": 0.82,
    "West": 0.82,
    "Nordost": 0.55,
    "Nordwest": 0.55,
    "Nord": 0.35,
}
TILT_CHOICES = [18, 22, 25, 30, 35]
BASE_IRRADIATION_KWH_M2 = 1180
MODULE_EFFICIENCY = 0.20
SYSTEM_FACTOR = 0.86
USABLE_AREA_FACTOR = 0.72


def _rectangle(lon: float, lat: float, width: float, height: float) -> list[list[float]]:
    left = lon - width / 2
    right = lon + width / 2
    bottom = lat - height / 2
    top = lat + height / 2
    return [[left, bottom], [right, bottom], [right, top], [left, top], [left, bottom]]


def _roof_aspect(rng: random.Random, suitability: str) -> tuple[str, int]:
    if suitability in {"hervorragend", "sehr gut"}:
        weights = [0.33, 0.21, 0.21, 0.10, 0.10, 0.02, 0.02, 0.01]
    elif suitability == "gut":
        weights = [0.16, 0.16, 0.16, 0.20, 0.20, 0.05, 0.05, 0.02]
    else:
        weights = [0.05, 0.08, 0.08, 0.14, 0.14, 0.18, 0.18, 0.15]
    return rng.choices(ASPECTS, weights=weights, k=1)[0]


def _tilt_factor(tilt_deg: int) -> float:
    return round(max(0.78, 1 - abs(tilt_deg - 30) / 85), 3)


def _offset(lon: float, lat: float, east_m: float, north_m: float) -> list[float]:
    lat_deg = north_m / 111_320
    lon_deg = east_m / (111_320 * math.cos(math.radians(lat)))
    return [round(lon + lon_deg, 7), round(lat + lat_deg, 7)]


def _oriented_roof_polygon(
    lon: float,
    lat: float,
    area_m2: float,
    aspect_deg: int,
    rng: random.Random,
) -> list[list[float]]:
    length_m = min(24, max(8, math.sqrt(area_m2) * rng.uniform(1.05, 1.45)))
    width_m = max(5, area_m2 / length_m)
    ridge_deg = math.radians((aspect_deg + 90) % 360)
    ridge_east = math.sin(ridge_deg)
    ridge_north = math.cos(ridge_deg)
    aspect_rad = math.radians(aspect_deg)
    aspect_east = math.sin(aspect_rad)
    aspect_north = math.cos(aspect_rad)

    corners = []
    for long_sign, wide_sign in [(-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1)]:
        east_m = ridge_east * length_m * long_sign / 2 + aspect_east * width_m * wide_sign / 2
        north_m = ridge_north * length_m * long_sign / 2 + aspect_north * width_m * wide_sign / 2
        corners.append(_offset(lon, lat, east_m, north_m))
    return corners


def build_demo_data(seed: int = 42) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Create municipality and roof tables."""

    rng = random.Random(seed)
    municipalities = []
    roofs = []

    for index, (municipality_id, name, canton, population, lon, lat, width, height) in enumerate(MUNICIPALITIES):
        municipalities.append(
            {
                "municipality_id": municipality_id,
                "name": name,
                "canton": canton,
                "population": population,
                "center_lon": lon,
                "center_lat": lat,
                "polygon": _rectangle(lon, lat, width, height),
            }
        )
        roof_count = 90 + index * 11
        adoption_bias = [0.23, 0.19, 0.16, 0.13, 0.20, 0.18, 0.11, 0.10][index]
        potential_bias = [1.20, 1.05, 0.95, 1.15, 1.00, 0.90, 0.85, 0.80][index]

        for roof_idx in range(roof_count):
            suitability = rng.choices(SUITABILITY, weights=[0.19, 0.31, 0.27, 0.16, 0.07], k=1)[0]
            area_m2 = round(rng.uniform(32, 220), 1)
            suitability_factor = {
                "hervorragend": 1.18,
                "sehr gut": 1.05,
                "gut": 0.86,
                "mittel": 0.63,
                "gering": 0.38,
            }[suitability]
            has_pv_probability = adoption_bias
            if suitability in {"hervorragend", "sehr gut"}:
                has_pv_probability += 0.12
            if name in {"Aadorf", "Sirnach"}:
                has_pv_probability -= 0.05
            aspect_label, aspect_deg = _roof_aspect(rng, suitability)
            tilt_deg = rng.choice(TILT_CHOICES)
            orientation_factor = ORIENTATION_FACTOR[aspect_label]
            tilt_factor = _tilt_factor(tilt_deg)
            usable_area_m2 = round(area_m2 * USABLE_AREA_FACTOR, 1)
            specific_yield_kwh_m2 = round(
                BASE_IRRADIATION_KWH_M2
                * MODULE_EFFICIENCY
                * SYSTEM_FACTOR
                * orientation_factor
                * tilt_factor
                * suitability_factor,
                1,
            )
            potential_kwh = round(usable_area_m2 * specific_yield_kwh_m2 * potential_bias, 0)
            lon_roof = round(lon + rng.uniform(-width * 0.42, width * 0.42), 6)
            lat_roof = round(lat + rng.uniform(-height * 0.42, height * 0.42), 6)

            roofs.append(
                {
                    "roof_id": f"{municipality_id}-roof-{roof_idx:03d}",
                    "municipality_id": municipality_id,
                    "lon": lon_roof,
                    "lat": lat_roof,
                    "suitability": suitability,
                    "aspect_label": aspect_label,
                    "aspect_deg": aspect_deg,
                    "tilt_deg": tilt_deg,
                    "orientation_factor": orientation_factor,
                    "tilt_factor": tilt_factor,
                    "usable_area_m2": usable_area_m2,
                    "specific_yield_kwh_m2": specific_yield_kwh_m2,
                    "base_irradiation_kwh_m2": BASE_IRRADIATION_KWH_M2,
                    "module_efficiency": MODULE_EFFICIENCY,
                    "system_factor": SYSTEM_FACTOR,
                    "roof_polygon": _oriented_roof_polygon(lon_roof, lat_roof, area_m2, aspect_deg, rng),
                    "area_m2": area_m2,
                    "potential_kwh": potential_kwh,
                    "has_pv": rng.random() < has_pv_probability,
                    "address_label": f"Demo-Dach {roof_idx + 1}, {name}",
                }
            )

    return pd.DataFrame(municipalities), pd.DataFrame(roofs)


def write_demo_csv(output_dir: str | Path) -> None:
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)
    municipalities, roofs = build_demo_data()
    municipalities.to_csv(output_path / "municipalities.csv", index=False)
    roofs.to_csv(output_path / "roofs.csv", index=False)
