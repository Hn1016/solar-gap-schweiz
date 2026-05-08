"""Small GeoAdmin API client used for real data acquisition.

The client intentionally focuses on small spatial extracts. For the graded
project, download one canton or a few municipalities, cache the raw files, and
run the same analysis pipeline used by the demo app.
"""

from __future__ import annotations

import json
import time
import urllib.parse
import urllib.request
from dataclasses import dataclass
from typing import Any


IDENTIFY_ENDPOINT = "https://api3.geo.admin.ch/rest/services/ech/MapServer/identify"

LAYER_SOLAR_ROOFS = "ch.bfe.solarenergie-eignung-daecher"
LAYER_POWER_PLANTS = "ch.bfe.elektrizitaetsproduktionsanlagen"
LAYER_MUNICIPALITIES = "ch.swisstopo.swissboundaries3d-gemeinde-flaeche.fill"


@dataclass(frozen=True)
class BoundingBox:
    """LV95 bounding box."""

    xmin: float
    ymin: float
    xmax: float
    ymax: float

    def as_geo_admin(self) -> str:
        return f"{self.xmin},{self.ymin},{self.xmax},{self.ymax}"


def identify_bbox(
    bbox: BoundingBox,
    layer: str,
    *,
    sr: int = 2056,
    limit: int = 200,
    return_geometry: bool = True,
    layer_def: str | None = None,
    pause_seconds: float = 0.2,
) -> list[dict[str, Any]]:
    """Query GeoAdmin features intersecting a bounding box.

    GeoAdmin caps identify responses at 200 features per request, so production
    extracts should tile a municipality bbox and call this function per tile.
    """

    params: dict[str, str | int] = {
        "geometryType": "esriGeometryEnvelope",
        "geometry": bbox.as_geo_admin(),
        "imageDisplay": "500,500,96",
        "mapExtent": bbox.as_geo_admin(),
        "tolerance": 0,
        "layers": f"all:{layer}",
        "returnGeometry": str(return_geometry).lower(),
        "geometryFormat": "geojson",
        "sr": sr,
        "limit": min(limit, 200),
        "lang": "de",
    }
    if layer_def:
        params["layerDefs"] = json.dumps({layer: layer_def})

    url = IDENTIFY_ENDPOINT + "?" + urllib.parse.urlencode(params)
    with urllib.request.urlopen(url, timeout=45) as response:
        payload = json.loads(response.read().decode("utf-8"))
    time.sleep(pause_seconds)
    return payload.get("results", [])


def tile_bbox(bbox: BoundingBox, columns: int, rows: int) -> list[BoundingBox]:
    """Split a bbox into smaller tiles to stay below API response limits."""

    width = (bbox.xmax - bbox.xmin) / columns
    height = (bbox.ymax - bbox.ymin) / rows
    tiles = []
    for col in range(columns):
        for row in range(rows):
            tiles.append(
                BoundingBox(
                    xmin=bbox.xmin + col * width,
                    ymin=bbox.ymin + row * height,
                    xmax=bbox.xmin + (col + 1) * width,
                    ymax=bbox.ymin + (row + 1) * height,
                )
            )
    return tiles

