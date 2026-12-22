import numpy as np
import pandas as pd

from model_service import FEATURE_COLUMNS, load_models, validate_features


def explain(features: dict) -> list:
    """Explain a prediction using the currently active Random Forest pipeline."""
    clean_features = validate_features(features)
    models = load_models()
    pipeline = models["random_forest"]
    preprocessor = pipeline.named_steps["preprocessor"]
    classifier = pipeline.named_steps["classifier"]

    import shap  # Import lazily so the prediction API can start without SHAP initialization.

    sample = pd.DataFrame([clean_features], columns=FEATURE_COLUMNS)
    encoded = preprocessor.transform(sample)
    if hasattr(encoded, "toarray"):
        encoded = encoded.toarray()

    explainer = shap.TreeExplainer(classifier)
    shap_values = explainer.shap_values(encoded)
    classes = list(classifier.classes_)
    success_index = classes.index("Success")

    if isinstance(shap_values, list):
        contributions = np.asarray(shap_values[success_index])[0]
    else:
        values = np.asarray(shap_values)
        if values.ndim == 3:
            contributions = values[0, :, success_index]
        elif values.ndim == 2 and values.shape[0] == 1:
            contributions = values[0]
        elif values.ndim == 2 and values.shape[1] == len(classes):
            contributions = values[:, success_index]
        else:
            contributions = values.reshape(-1)

    encoded_names = preprocessor.get_feature_names_out()
    grouped = {}
    for feature in FEATURE_COLUMNS:
        grouped[feature] = sum(
            float(value)
            for name, value in zip(encoded_names, contributions)
            if name.startswith(feature + "_")
        )

    total_impact = sum(abs(value) for value in grouped.values()) or 1.0
    factors = []
    for feature, value in grouped.items():
        direction = "towards_success" if value > 0 else "towards_failure" if value < 0 else "neutral"
        factors.append({
            "feature": feature,
            "direction": direction,
            "relativeImpact": round(abs(value) / total_impact * 100, 2),
            "explanation": f"{feature.replace('_', ' ').capitalize()}: {clean_features[feature].replace('_', ' ')}",
        })

    return sorted(factors, key=lambda item: item["relativeImpact"], reverse=True)
