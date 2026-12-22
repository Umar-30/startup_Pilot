import joblib
import pandas as pd

from config import RANDOM_FOREST_PATH


def main():

    # 1. Check saved model
    if not RANDOM_FOREST_PATH.exists():
        raise FileNotFoundError(
            "Random Forest model not found. Run train_model.py first."
        )

    # 2. Load trained model
    model = joblib.load(RANDOM_FOREST_PATH)

    # 3. Get preprocessing and classifier
    preprocessor = model.named_steps["preprocessor"]
    classifier = model.named_steps["classifier"]

    # 4. Get encoded feature names
    feature_names = preprocessor.get_feature_names_out()

    # 5. Get feature importance
    importances = classifier.feature_importances_

    # 6. Create importance table
    importance_df = pd.DataFrame({
        "Feature": feature_names,
        "Importance": importances
    })

    importance_df = importance_df.sort_values(
        by="Importance",
        ascending=False
    )

    # 7. Display results
    print("\n========== RANDOM FOREST FEATURE IMPORTANCE ==========")

    for _, row in importance_df.iterrows():

        print(
            f"{row['Feature']}: "
            f"{row['Importance']:.4f} "
            f"({row['Importance'] * 100:.2f}%)"
        )

    # 8. Save results
    output_path = RANDOM_FOREST_PATH.parent / "feature_importance.csv"

    importance_df.to_csv(output_path, index=False)

    print("\nFeature importance saved successfully!")
    print("Location:", output_path)


if __name__ == "__main__":
    main()