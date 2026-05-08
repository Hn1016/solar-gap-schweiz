"""Export analysis results for the static web application."""

from __future__ import annotations

import json
from pathlib import Path

import pandas as pd

from solar_gap.analysis import analyse_market_gap, rank_municipalities


def _records(df: pd.DataFrame) -> list[dict]:
    return json.loads(df.to_json(orient="records"))


def build_web_payload(municipalities: pd.DataFrame, roofs: pd.DataFrame) -> dict:
    roof_flags, summary = analyse_market_gap(roofs, municipalities)
    ranked = rank_municipalities(summary, top_n=len(summary))
    gap_roofs = roof_flags.loc[roof_flags["is_gap"]].copy()
    gap_roofs["potential_mwh"] = (gap_roofs["potential_kwh"] / 1000).round(1)

    return {
        "meta": {
            "title": "SolarGap Schweiz",
            "region": "Kanton Thurgau Demo-Ausschnitt",
            "research_question": "Wo ist das Delta zwischen theoretisch möglichem und aktuell realisiertem Solarausbau auf Gemeindeebene am grössten?",
            "data_note": "Demo-Daten für UI und Methodik. Die Pipeline ist für GeoAdmin-Daten vorbereitet.",
        },
        "municipalities": _records(summary),
        "ranked": _records(ranked),
        "roofs": _records(gap_roofs),
    }


def write_web_data(payload: dict, target: str | Path) -> None:
    target_path = Path(target)
    target_path.parent.mkdir(parents=True, exist_ok=True)
    target_path.write_text(
        "window.SOLAR_GAP_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
