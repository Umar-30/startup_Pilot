"""Save the exact feature vocabulary learned by each trained model."""
import json
from datetime import datetime, timezone
from pathlib import Path

from config import DATASET_MODE
from dataset_schema import FEATURE_COLUMNS, TARGET_COLUMN, SCHEMA_VERSION


def metadata_path(model_path: Path) -> Path:
    return model_path.with_suffix(model_path.suffix + ".meta.json")


def save_model_metadata(model, model_path: Path, training_df) -> Path:
    preprocessor = model.named_steps["preprocessor"]
    categories = {
        feature: [str(value) for value in values]
        for feature, values in zip(FEATURE_COLUMNS, preprocessor.categories_)
    }
    payload = {
        "schema_version": SCHEMA_VERSION,
        "dataset_mode": DATASET_MODE,
        "feature_columns": FEATURE_COLUMNS,
        "target_column": TARGET_COLUMN,
        "allowed_values": categories,
        "outcome_values": [str(value) for value in model.classes_],
        "training_rows": int(len(training_df)),
        "trained_at_utc": datetime.now(timezone.utc).isoformat(),
    }
    path = metadata_path(model_path)
    path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    return path
