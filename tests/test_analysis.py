import sys
import unittest
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from solar_gap.analysis import analyse_market_gap, mark_eligible_roofs, rank_municipalities


class SolarGapAnalysisTest(unittest.TestCase):
    def setUp(self):
        self.municipalities = pd.DataFrame(
            [
                {"municipality_id": "a", "name": "Alpha", "population": 1000},
                {"municipality_id": "b", "name": "Beta", "population": 1000},
            ]
        )
        self.roofs = pd.DataFrame(
            [
                {
                    "roof_id": "r1",
                    "municipality_id": "a",
                    "suitability": "hervorragend",
                    "potential_kwh": 10000,
                    "area_m2": 60,
                    "has_pv": False,
                },
                {
                    "roof_id": "r2",
                    "municipality_id": "a",
                    "suitability": "gut",
                    "potential_kwh": 6000,
                    "area_m2": 40,
                    "has_pv": False,
                },
                {
                    "roof_id": "r3",
                    "municipality_id": "b",
                    "suitability": "sehr gut",
                    "potential_kwh": 12000,
                    "area_m2": 80,
                    "has_pv": True,
                },
            ]
        )

    def test_only_high_potential_roofs_without_pv_are_gaps(self):
        flags = mark_eligible_roofs(self.roofs)

        self.assertTrue(flags.loc[flags["roof_id"] == "r1", "is_gap"].item())
        self.assertFalse(flags.loc[flags["roof_id"] == "r2", "is_gap"].item())
        self.assertFalse(flags.loc[flags["roof_id"] == "r3", "is_gap"].item())

    def test_aggregation_calculates_gap_metrics(self):
        _, summary = analyse_market_gap(self.roofs, self.municipalities)
        alpha = summary.loc[summary["municipality_id"] == "a"].iloc[0]
        beta = summary.loc[summary["municipality_id"] == "b"].iloc[0]

        self.assertEqual(alpha["unused_potential_kwh"], 10000)
        self.assertEqual(alpha["gap_roofs"], 1)
        self.assertEqual(beta["unused_potential_kwh"], 0)
        self.assertEqual(beta["realised_potential_kwh"], 12000)

    def test_ranking_prefers_larger_market_gap(self):
        _, summary = analyse_market_gap(self.roofs, self.municipalities)
        ranked = rank_municipalities(summary, top_n=1)

        self.assertEqual(ranked.iloc[0]["municipality_id"], "a")


if __name__ == "__main__":
    unittest.main()

