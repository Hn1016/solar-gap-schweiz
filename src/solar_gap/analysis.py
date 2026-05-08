"""Core calculations for the solar geomarketing app.

The module keeps geospatial UI concerns out of the analytical pipeline. In a
full production run the roof and plant tables can come from GeoAdmin exports;
for presentation and tests the same functions work on deterministic demo data.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Iterable

import pandas as pd


EXCELLENT_CLASSES = {"excellent", "hervorragend", "sehr gut", "very good"}


@dataclass(frozen=True)
class GapWeights:
    """Weights used for the marketing attractiveness score."""

    unused_potential: float = 0.50
    gap_rate: float = 0.30
    roof_density: float = 0.20


def _min_max(series: pd.Series) -> pd.Series:
    minimum = series.min()
    maximum = series.max()
    if pd.isna(minimum) or pd.isna(maximum) or maximum == minimum:
        return pd.Series(0.0, index=series.index)
    return (series - minimum) / (maximum - minimum)


def _normalise_suitability(value: object) -> str:
    return str(value).strip().lower()


def mark_eligible_roofs(
    roofs: pd.DataFrame,
    eligible_classes: Iterable[str] = EXCELLENT_CLASSES,
) -> pd.DataFrame:
    """Add boolean flags used by the gap analysis.

    Expected roof columns:
    roof_id, municipality_id, suitability, potential_kwh, area_m2, has_pv.
    """

    required = {
        "roof_id",
        "municipality_id",
        "suitability",
        "potential_kwh",
        "area_m2",
        "has_pv",
    }
    missing = required.difference(roofs.columns)
    if missing:
        raise ValueError(f"Missing roof columns: {sorted(missing)}")

    eligible = {_normalise_suitability(value) for value in eligible_classes}
    result = roofs.copy()
    result["suitability_norm"] = result["suitability"].map(_normalise_suitability)
    result["is_high_potential"] = result["suitability_norm"].isin(eligible)
    result["is_gap"] = result["is_high_potential"] & ~result["has_pv"].astype(bool)
    result["unused_potential_kwh"] = result["potential_kwh"].where(result["is_gap"], 0)
    result["realised_potential_kwh"] = result["potential_kwh"].where(result["has_pv"], 0)
    return result


def analyse_market_gap(
    roofs: pd.DataFrame,
    municipalities: pd.DataFrame,
    weights: GapWeights | None = None,
) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Return roof-level flags and municipality-level marketing metrics."""

    weights = weights or GapWeights()
    roof_flags = mark_eligible_roofs(roofs)

    grouped = roof_flags.groupby("municipality_id", as_index=False).agg(
        roof_count=("roof_id", "count"),
        high_potential_roofs=("is_high_potential", "sum"),
        gap_roofs=("is_gap", "sum"),
        existing_pv_roofs=("has_pv", "sum"),
        total_potential_kwh=("potential_kwh", "sum"),
        high_potential_kwh=(
            "potential_kwh",
            lambda values: values[roof_flags.loc[values.index, "is_high_potential"]].sum(),
        ),
        unused_potential_kwh=("unused_potential_kwh", "sum"),
        realised_potential_kwh=("realised_potential_kwh", "sum"),
        gap_area_m2=("area_m2", lambda values: values[roof_flags.loc[values.index, "is_gap"]].sum()),
    )

    result = municipalities.merge(grouped, on="municipality_id", how="left").fillna(0)
    result["gap_rate"] = result["unused_potential_kwh"] / result["high_potential_kwh"].replace(0, pd.NA)
    result["pv_penetration_rate"] = result["existing_pv_roofs"] / result["high_potential_roofs"].replace(0, pd.NA)
    result["gap_rate"] = result["gap_rate"].fillna(0)
    result["pv_penetration_rate"] = result["pv_penetration_rate"].fillna(0)
    result["roof_density"] = result["gap_roofs"] / result["population"].replace(0, pd.NA) * 1000
    result["roof_density"] = result["roof_density"].fillna(0)

    result["market_score"] = (
        _min_max(result["unused_potential_kwh"]) * weights.unused_potential
        + _min_max(result["gap_rate"]) * weights.gap_rate
        + _min_max(result["roof_density"]) * weights.roof_density
    ) * 100
    result["market_score"] = result["market_score"].round(1)

    result["unused_potential_mwh"] = (result["unused_potential_kwh"] / 1000).round(1)
    result["realised_potential_mwh"] = (result["realised_potential_kwh"] / 1000).round(1)
    result["gap_rate_pct"] = (result["gap_rate"] * 100).round(1)
    result["pv_penetration_pct"] = (result["pv_penetration_rate"] * 100).round(1)
    return roof_flags, result


def rank_municipalities(summary: pd.DataFrame, top_n: int = 10) -> pd.DataFrame:
    """Rank municipalities by marketing score and unused solar potential."""

    return (
        summary.sort_values(
            ["market_score", "unused_potential_kwh", "gap_rate"],
            ascending=[False, False, False],
        )
        .head(top_n)
        .reset_index(drop=True)
    )

