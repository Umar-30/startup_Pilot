"""Safely train both models against one selected dataset mode."""
import os
import shutil
import subprocess
import sys
from pathlib import Path

from config import BASE_DIR, MODEL_DIR, DATASET_MODE, DATASET_PATH
from load_data import load_data
from dataset_schema import TARGET_COLUMN


def main():
    # Fail before touching existing production models if the dataset is not ready.
    frame = load_data()
    counts = frame[TARGET_COLUMN].value_counts()
    if counts.min() < 5:
        raise ValueError(
            "At least 5 eligible records per outcome (Success and Failure) are "
            "required for the configured 5-fold cross-validation. "
            f"Current counts: {counts.to_dict()}"
        )

    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    staging = MODEL_DIR / ".staging"
    if staging.exists():
        shutil.rmtree(staging)
    staging.mkdir(parents=True)

    environment = os.environ.copy()
    environment["STARTUP_MODEL_DIR"] = str(staging)

    try:
        for script in ("train_model.py", "logistic_explain.py"):
            print(f"\n========== TRAINING {script} ({DATASET_MODE}) ==========")
            subprocess.run(
                [sys.executable, str(BASE_DIR / script)],
                cwd=BASE_DIR,
                env=environment,
                check=True,
            )

        expected_files = [
            "startup_success_model.pkl",
            "startup_success_model.pkl.meta.json",
            "logistic_regression_model.pkl",
            "logistic_regression_model.pkl.meta.json",
        ]
        missing = [name for name in expected_files if not (staging / name).exists()]
        if missing:
            raise RuntimeError(f"Training did not produce expected artifacts: {missing}")

        # Promote only after BOTH models and metadata have been produced successfully.
        for name in expected_files:
            os.replace(staging / name, MODEL_DIR / name)

        print("\nBoth models were trained and promoted successfully.")
        print("Dataset mode:", DATASET_MODE)
        print("Dataset:", DATASET_PATH)
        print("Eligible records:", len(frame))
        print("Excluded incomplete records:", frame.attrs.get("load_report", {}).get("excluded_incomplete_feature_records", 0))
        print("Restart FastAPI to load the new model package.")
    finally:
        if staging.exists():
            shutil.rmtree(staging, ignore_errors=True)


if __name__ == "__main__":
    main()
