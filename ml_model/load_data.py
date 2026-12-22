import pandas as pd

from config import DATASET_PATH, DATASET_MODE
from dataset_schema import (
    METADATA_COLUMNS,
    FEATURE_COLUMNS,
    TARGET_COLUMN,
    DEVELOPMENT_CATEGORY_VALUES,
    TARGET_VALUES,
    VERIFICATION_STATUSES,
    TRAINING_VERIFICATION_STATUSES,
    MISSING_FEATURE_TOKENS,
)


def _clean_feature_values(df: pd.DataFrame) -> pd.DataFrame:
    """Trim category strings and turn explicit unknown markers into missing."""
    result = df.copy()
    for column in FEATURE_COLUMNS:
        values = result[column].astype("string").str.strip()
        lowered = values.str.lower()
        values = values.mask(lowered.isin(MISSING_FEATURE_TOKENS), pd.NA)
        result[column] = values
    return result


def _validate_research_metadata(df: pd.DataFrame) -> pd.DataFrame:
    """Validate metadata and return only rows approved for model training."""
    result = df.copy()

    if result["startup_id"].astype("string").str.strip().eq("").any():
        raise ValueError("Empty startup_id values found.")
    if result["startup_id"].duplicated().any():
        raise ValueError("Duplicate startup_id values found.")

    for column in METADATA_COLUMNS:
        if result[column].isna().any():
            raise ValueError(f"Missing research metadata in {column}.")
        if result[column].astype("string").str.strip().eq("").any():
            raise ValueError(f"Empty research metadata in {column}.")

    invalid_source_tokens = MISSING_FEATURE_TOKENS
    sources = result["evidence_sources"].astype("string").str.strip()
    if sources.str.lower().isin(invalid_source_tokens).any():
        raise ValueError("Missing or placeholder evidence_sources found.")

    statuses = set(result["verification_status"].astype(str).str.strip().str.lower())
    invalid_statuses = statuses - set(VERIFICATION_STATUSES)
    if invalid_statuses:
        raise ValueError(f"Invalid verification_status values: {sorted(invalid_statuses)}")

    date_columns = ["founding_date", "evidence_cutoff_date", "outcome_assessment_date"]
    for column in date_columns:
        result[column] = pd.to_datetime(result[column], errors="coerce")
        if result[column].isna().any():
            raise ValueError(f"Invalid or missing dates found in {column}.")

    if not (result["founding_date"] <= result["evidence_cutoff_date"]).all():
        raise ValueError("evidence_cutoff_date cannot be before founding_date.")

    max_cutoff = result["founding_date"] + pd.DateOffset(months=12)
    if not (result["evidence_cutoff_date"] <= max_cutoff).all():
        raise ValueError("evidence_cutoff_date exceeds the first 12 months after founding.")

    if not (result["evidence_cutoff_date"] < result["outcome_assessment_date"]).all():
        raise ValueError("outcome_assessment_date must be after evidence_cutoff_date.")

    verified_mask = result["verification_status"].astype(str).str.strip().str.lower().isin(
        TRAINING_VERIFICATION_STATUSES
    )
    excluded_status_count = int((~verified_mask).sum())
    eligible = result.loc[verified_mask].copy()
    eligible.attrs["excluded_unverified_records"] = excluded_status_count
    return eligible


def load_data() -> pd.DataFrame:
    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Selected {DATASET_MODE!r} dataset was not found: {DATASET_PATH}. "
            "For research mode, place startup_research_data.csv in ml_model/data/."
        )

    df = pd.read_csv(DATASET_PATH, keep_default_na=True)
    source_row_count = int(len(df))
    model_columns = FEATURE_COLUMNS + [TARGET_COLUMN]
    required_columns = (METADATA_COLUMNS + model_columns) if DATASET_MODE == "research" else model_columns

    missing_columns = [column for column in required_columns if column not in df.columns]
    if missing_columns:
        raise ValueError(f"Dataset is missing required columns: {missing_columns}")

    # Ignore extra columns deliberately; only approved metadata and model fields are used.
    df = df[required_columns].copy()

    excluded_unverified = 0
    if DATASET_MODE == "research":
        df = _validate_research_metadata(df)
        excluded_unverified = int(df.attrs.get("excluded_unverified_records", 0))

    # A literal unknown is missing research information, not a learned category.
    df = _clean_feature_values(df)
    incomplete_mask = df[FEATURE_COLUMNS].isna().any(axis=1)
    excluded_incomplete = int(incomplete_mask.sum())
    df = df.loc[~incomplete_mask].copy()

    # Normalize target whitespace, but do not silently change its meaning.
    df[TARGET_COLUMN] = df[TARGET_COLUMN].astype("string").str.strip()
    if df[TARGET_COLUMN].isna().any() or df[TARGET_COLUMN].eq("").any():
        raise ValueError("Missing Outcome values found in eligible records.")

    invalid_outcomes = set(df[TARGET_COLUMN].astype(str).unique()) - set(TARGET_VALUES)
    if invalid_outcomes:
        raise ValueError(f"Invalid Outcome labels: {sorted(invalid_outcomes)}")

    if DATASET_MODE == "development":
        for column in FEATURE_COLUMNS:
            actual = set(df[column].astype(str).unique())
            allowed = set(DEVELOPMENT_CATEGORY_VALUES[column])
            invalid = actual - allowed
            if invalid:
                raise ValueError(
                    f"Invalid development values in {column}: {sorted(invalid)}. "
                    f"Allowed: {sorted(allowed)}"
                )
    else:
        # Research vocabulary is data-driven: new legitimate category values are
        # picked up by the encoder and saved with each trained model.
        for column in FEATURE_COLUMNS:
            if df[column].astype(str).str.strip().eq("").any():
                raise ValueError(f"Empty feature values remain in {column}.")

    if df.empty:
        raise ValueError("No eligible complete records remain after research filtering.")
    if df[TARGET_COLUMN].nunique() != 2:
        raise ValueError("Training data must contain both Success and Failure outcomes.")

    df.attrs["load_report"] = {
        "dataset_mode": DATASET_MODE,
        "source_rows": source_row_count,
        "eligible_rows": int(len(df)),
        "excluded_unverified_records": excluded_unverified,
        "excluded_incomplete_feature_records": excluded_incomplete,
        "feature_categories": {
            column: sorted(df[column].astype(str).unique().tolist())
            for column in FEATURE_COLUMNS
        },
    }
    return df


if __name__ == "__main__":
    data = load_data()
    report = data.attrs.get("load_report", {})
    print("\nDataset validation passed.")
    print("Mode:", DATASET_MODE)
    print("Path:", DATASET_PATH)
    print("Eligible rows:", len(data))
    print("Excluded unverified records:", report.get("excluded_unverified_records", 0))
    print("Excluded records with missing/unknown features:", report.get("excluded_incomplete_feature_records", 0))
    print("Feature count:", len(FEATURE_COLUMNS))
    print("Outcome distribution:\n", data[TARGET_COLUMN].value_counts())
    print("Detected vocabulary:", report.get("feature_categories", {}))
