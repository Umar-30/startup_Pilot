from sklearn.preprocessing import OneHotEncoder

from dataset_schema import FEATURE_COLUMNS


def build_preprocessor():
    """Learn categories from the selected, validated training dataset."""
    return OneHotEncoder(handle_unknown="error")


def encode_features(df):
    missing_columns = [column for column in FEATURE_COLUMNS if column not in df.columns]
    if missing_columns:
        raise ValueError(f"Missing feature columns: {missing_columns}")

    encoder = build_preprocessor()
    encoded_data = encoder.fit_transform(df[FEATURE_COLUMNS])
    return encoded_data, encoder
