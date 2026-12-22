import pandas as pd

from load_data import load_data
from preprocess import encode_features
from config import (
    ENCODED_DATASET_PATH,
    TARGET_COLUMN
)


def main():

    # 1. Load and validate original dataset
    df = load_data()

    # 2. Encode input features
    encoded_data, encoder = encode_features(df)

    # 3. Convert encoded matrix into DataFrame
    encoded_df = pd.DataFrame(
        encoded_data.toarray(),
        columns=encoder.get_feature_names_out(),
        index=df.index
    )

    # 4. Add original outcome labels
    encoded_df[TARGET_COLUMN] = df[TARGET_COLUMN].values

    # 5. Save encoded dataset
    encoded_df.to_csv(
        ENCODED_DATASET_PATH,
        index=False
    )

    print("Encoding completed successfully!")
    print("Original dataset shape:", df.shape)
    print("Encoded dataset shape:", encoded_df.shape)
    print("Saved to:", ENCODED_DATASET_PATH)


if __name__ == "__main__":
    main()