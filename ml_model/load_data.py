import pandas as pd

from config import DATASET_PATH, DATASET_MODE

from dataset_schema import (
    METADATA_COLUMNS,
    FEATURE_COLUMNS,
    TARGET_COLUMN,
    CATEGORY_VALUES,
    TARGET_VALUES,
    VERIFICATION_STATUSES
)


def load_data():

    # 1. Check dataset existence
    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found: {DATASET_PATH}"
        )

    # 2. Load dataset
    df = pd.read_csv(DATASET_PATH)

    # 3. Define required columns according to mode
    model_columns = FEATURE_COLUMNS + [TARGET_COLUMN]

    if DATASET_MODE == "research":
        required_columns = METADATA_COLUMNS + model_columns
    else:
        required_columns = model_columns

    # 4. Check required columns
    missing_columns = [
        col for col in required_columns
        if col not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            f"Missing columns: {missing_columns}"
        )

    # 5. Keep required columns
    df = df[required_columns].copy()

    # 6. Check missing values
    if df[required_columns].isnull().any().any():

        missing = df.columns[
            df.isnull().any()
        ].tolist()

        raise ValueError(
            f"Missing values found: {missing}"
        )

    # 7. Research metadata validation
    if DATASET_MODE == "research":

        # Check unique startup IDs
        if df["startup_id"].duplicated().any():
            raise ValueError(
                "Duplicate startup_id values found."
            )

        # Check empty metadata fields
        for column in [
            "startup_id",
            "evidence_sources",
            "verification_status"
        ]:

            empty_values = (
                df[column].astype(str).str.strip() == ""
            )

            if empty_values.any():
                raise ValueError(
                    f"Empty metadata values found in {column}"
                )

        # 8. Validate evidence source references
        invalid_source_values = {
            "unknown",
            "n/a",
            "na",
            "none",
            "null",
            "tbd",
            "not available"
        }

        for source in df["evidence_sources"]:

            source_text = str(source).strip().lower()

            if source_text in invalid_source_values:
                raise ValueError(
                    "Missing or placeholder evidence source found."
                )

        # 9. Validate verification statuses
        invalid_statuses = (
            set(df["verification_status"].unique())
            - set(VERIFICATION_STATUSES)
        )

        if invalid_statuses:
            raise ValueError(
                f"Invalid verification statuses: {invalid_statuses}. "
                f"Allowed values: {VERIFICATION_STATUSES}"
            )

        # 10. Validate dates
        date_columns = [
            "founding_date",
            "evidence_cutoff_date",
            "outcome_assessment_date"
        ]

        for column in date_columns:

            df[column] = pd.to_datetime(
                df[column],
                errors="coerce"
            )

            if df[column].isnull().any():
                raise ValueError(
                    f"Invalid dates found in {column}"
                )

        # 11. Evidence cutoff cannot be before founding
        if not (
            df["founding_date"] <= df["evidence_cutoff_date"]
        ).all():
            raise ValueError(
                "Evidence cutoff cannot be before founding date."
            )

        # 12. Evidence cutoff must be within first 12 months
        maximum_cutoff_dates = (
            df["founding_date"] + pd.DateOffset(months=12)
        )

        if not (
            df["evidence_cutoff_date"] <= maximum_cutoff_dates
        ).all():
            raise ValueError(
                "Evidence cutoff exceeds the first 12 months "
                "after founding."
            )

        # 13. Outcome assessment must be after cutoff
        if not (
            df["evidence_cutoff_date"]
            < df["outcome_assessment_date"]
        ).all():
            raise ValueError(
                "Outcome assessment must be after evidence cutoff."
            )

    # 14. Validate feature categories
    for column in FEATURE_COLUMNS:

        allowed_values = CATEGORY_VALUES[column]

        invalid_values = (
            set(df[column].unique()) - set(allowed_values)
        )

        if invalid_values:
            raise ValueError(
                f"Invalid values in {column}: {invalid_values}"
            )

    # 15. Validate target labels
    actual_outcomes = set(df[TARGET_COLUMN].unique())

    invalid_outcomes = (
        actual_outcomes - set(TARGET_VALUES)
    )

    if invalid_outcomes:
        raise ValueError(
            f"Invalid outcome labels: {invalid_outcomes}"
        )

    return df


if __name__ == "__main__":

    data = load_data()

    print("\nDataset loaded successfully!")
    print("Dataset mode:", DATASET_MODE)
    print("Dataset path:", DATASET_PATH)
    print("Dataset shape:", data.shape)

    if DATASET_MODE == "research":
        print("\nMetadata preview:")
        print(data[METADATA_COLUMNS].head())

    print("\nModel feature shape:")
    print(data[FEATURE_COLUMNS].shape)

    print("\nOutcome distribution:")
    print(data[TARGET_COLUMN].value_counts())