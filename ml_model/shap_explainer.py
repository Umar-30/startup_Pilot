import json

import joblib
import shap
import numpy as np

from config import RANDOM_FOREST_PATH
from dataset_schema import FEATURE_COLUMNS
from load_data import load_data


def main():

    # 1. Load trained Random Forest model
    model = joblib.load(RANDOM_FOREST_PATH)

    # 2. Load dataset
    df = load_data()

    # 3. Select one startup using only ML features
    sample = df.iloc[[0]][FEATURE_COLUMNS].copy()

    # 4. Validate feature structure
    if list(sample.columns) != FEATURE_COLUMNS:
        raise ValueError("Incorrect feature columns detected.")

    if sample.shape[1] != 13:
        raise ValueError(
            f"Expected 13 features, but received {sample.shape[1]}."
        )

    print("\nFeature validation passed.")
    print("Features received by SHAP:", sample.shape[1])

    print("\nSTARTUP INPUT:")
    print(sample.to_string(index=False))

    # 5. Make prediction
    prediction = model.predict(sample)[0]

    probabilities = model.predict_proba(sample)[0]
    classes = list(model.classes_)

    success_index = classes.index("Success")
    success_probability = float(probabilities[success_index])

    # 6. Prepare encoded input for SHAP
    preprocessor = model.named_steps["preprocessor"]
    classifier = model.named_steps["classifier"]

    encoded_sample = preprocessor.transform(sample)

    # 7. Convert encoded data into a numerical array
    if hasattr(encoded_sample, "toarray"):
        encoded_sample = encoded_sample.toarray()

    encoded_sample = np.asarray(
        encoded_sample,
        dtype=float
    )

    # 8. Calculate SHAP values
    explainer = shap.TreeExplainer(classifier)
    shap_values = explainer.shap_values(encoded_sample)

    # Select Success class SHAP values
    if isinstance(shap_values, list):
        success_shap = shap_values[success_index][0]
    else:
        success_shap = shap_values[0]

        if success_shap.ndim == 2:
            success_shap = success_shap[:, success_index]

    # 9. Group encoded contributions by original feature
    encoded_names = preprocessor.get_feature_names_out()

    contributions = []

    for feature in FEATURE_COLUMNS:

        feature_contribution = sum(
            float(value)
            for name, value in zip(encoded_names, success_shap)
            if name.startswith(feature + "_")
        )

        contributions.append({
            "name": feature,
            "contribution": feature_contribution
        })

    # 10. Calculate relative impact percentages
    total_impact = sum(
        abs(item["contribution"])
        for item in contributions
    )

    for item in contributions:

        value = item["contribution"]

        if total_impact == 0:
            relative_impact = 0.0
        else:
            relative_impact = (
                abs(value) / total_impact
            ) * 100

        item["relative_impact_percent"] = round(
            relative_impact, 2
        )

        if value > 0:
            item["direction"] = "towards_success"
        elif value < 0:
            item["direction"] = "towards_failure"
        else:
            item["direction"] = "neutral"

        item["contribution"] = round(value, 6)

    # 11. Prepare frontend-ready result
    result = {
        "prediction": str(prediction),
        "success_probability": round(
            success_probability * 100, 2
        ),
        "factors": contributions
    }

    # 12. Display result
    print("\nPREDICTION:")
    print(json.dumps(result, indent=4))

    # 13. Save JSON output
    output_path = (
        RANDOM_FOREST_PATH.parent / "shap_explanation.json"
    )

    with open(output_path, "w", encoding="utf-8") as file:
        json.dump(result, file, indent=4)

    print(f"\nJSON saved at: {output_path}")


if __name__ == "__main__":
    main()