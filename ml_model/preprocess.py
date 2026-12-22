from sklearn.preprocessing import OneHotEncoder

from dataset_schema import (
    FEATURE_COLUMNS,
    CATEGORY_VALUES
)


def build_preprocessor():

    categories = [
        CATEGORY_VALUES[column]
        for column in FEATURE_COLUMNS
    ]

    encoder = OneHotEncoder(
        categories=categories,
        handle_unknown="error"
    )

    return encoder


def encode_features(df):

    missing_columns = [
        column for column in FEATURE_COLUMNS
        if column not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            f"Missing feature columns: {missing_columns}"
        )

    encoder = build_preprocessor()

    encoded_data = encoder.fit_transform(
        df[FEATURE_COLUMNS]
    )

    return encoded_data, encoder