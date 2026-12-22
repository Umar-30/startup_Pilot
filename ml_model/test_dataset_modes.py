"""Regression tests for development/research dataset switching."""
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import pandas as pd

import load_data as loader
from dataset_schema import FEATURE_COLUMNS, METADATA_COLUMNS


class DatasetModeTests(unittest.TestCase):
    def _research_frame(self):
        base = {
            "founders_prior_startup_experience": "new_research_category",
            "technical_founder_present": "yes",
            "founding_team_size_range": "small_team",
            "role_clarity_score": "high",
            "decision_authority_defined": "yes",
            "problem_validation_level": "prototype_tested",
            "market_competition_awareness": "clear_known_competitors",
            "target_customer_definition_clarity": "very_clear",
            "value_proposition_specificity": "highly_unique",
            "execution_plan_detail_level": "milestone_based",
            "resource_availability_level": "adequate",
            "timeline_realism_score": "realistic",
            "early_metrics_defined": "yes",
        }
        statuses = ["verified", "verified", "verified", "verified", "pending", "rejected"]
        outcomes = ["Success", "Failure", "Success", "Failure", "Success", "Failure"]
        rows = []
        for index, (status, outcome) in enumerate(zip(statuses, outcomes), start=1):
            row = dict(base)
            row.update({
                "startup_id": f"R-{index}",
                "founding_date": "2020-01-01",
                "evidence_cutoff_date": "2020-12-01",
                "outcome_assessment_date": "2021-01-01",
                "evidence_sources": f"https://evidence-{index}.example",
                "verification_status": status,
                "Outcome": outcome,
            })
            rows.append(row)
        # A verified row with unknown feature information is excluded, not learned.
        rows[1]["technical_founder_present"] = "unknown"
        return pd.DataFrame(rows, columns=METADATA_COLUMNS + FEATURE_COLUMNS + ["Outcome"])

    def test_development_dataset_loads(self):
        original_mode = loader.DATASET_MODE
        original_path = loader.DATASET_PATH
        try:
            loader.DATASET_MODE = "development"
            loader.DATASET_PATH = Path(__file__).resolve().parent / "data" / "startup_data.csv"
            data = loader.load_data()
            self.assertEqual(len(data), 63)
            self.assertEqual(len(FEATURE_COLUMNS), 13)
        finally:
            loader.DATASET_MODE = original_mode
            loader.DATASET_PATH = original_path

    def test_research_mode_discovers_values_and_excludes_unverified_or_unknown(self):
        with tempfile.TemporaryDirectory() as directory:
            csv_path = Path(directory) / "startup_research_data.csv"
            self._research_frame().to_csv(csv_path, index=False)
            original_mode = loader.DATASET_MODE
            original_path = loader.DATASET_PATH
            try:
                loader.DATASET_MODE = "research"
                loader.DATASET_PATH = csv_path
                data = loader.load_data()
                report = data.attrs["load_report"]
                self.assertEqual(len(data), 3)
                self.assertEqual(report["excluded_unverified_records"], 2)
                self.assertEqual(report["excluded_incomplete_feature_records"], 1)
                self.assertEqual(
                    report["feature_categories"]["founders_prior_startup_experience"],
                    ["new_research_category"],
                )
                self.assertNotIn("unknown", data["technical_founder_present"].tolist())
            finally:
                loader.DATASET_MODE = original_mode
                loader.DATASET_PATH = original_path


if __name__ == "__main__":
    unittest.main()
