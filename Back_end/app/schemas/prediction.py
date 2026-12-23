from pathlib import Path
import sys
from typing import Any

from pydantic import BaseModel, ConfigDict, model_validator


# -------------------------------------------------
# IMPORT EXISTING ML SCHEMA
# -------------------------------------------------

PROJECT_ROOT = Path(__file__).resolve().parents[3]
ML_MODEL_DIR = PROJECT_ROOT / "ml_model"

if str(ML_MODEL_DIR) not in sys.path:
    sys.path.insert(0, str(ML_MODEL_DIR))

from dataset_schema import FEATURE_COLUMNS, CATEGORY_VALUES


# -------------------------------------------------
# PREDICTION REQUEST
# -------------------------------------------------

class PredictionRequest(BaseModel):

    model_config = ConfigDict(extra="forbid")

    features: dict[str, Any]

    @model_validator(mode="after")
    def validate_features(self):

        submitted_features = self.features

        # Check missing features
        missing = [
            feature
            for feature in FEATURE_COLUMNS
            if feature not in submitted_features
        ]

        if missing:
            raise ValueError(
                f"Missing required features: {missing}"
            )

        # Check unexpected features
        unexpected = [
            feature
            for feature in submitted_features
            if feature not in FEATURE_COLUMNS
        ]

        if unexpected:
            raise ValueError(
                f"Unexpected features: {unexpected}"
            )

        # Check allowed values
        for feature in FEATURE_COLUMNS:

            value = submitted_features[feature]
            allowed_values = CATEGORY_VALUES[feature]

            if value not in allowed_values:
                raise ValueError(
                    f"Invalid value for '{feature}': {value}. "
                    f"Allowed values: {allowed_values}"
                )

        # Keep features in the exact ML schema order
        self.features = {
            feature: submitted_features[feature]
            for feature in FEATURE_COLUMNS
        }

        return self