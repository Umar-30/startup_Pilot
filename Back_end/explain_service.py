import pandas as pd
import shap

from model_service import FEATURES, MODELS

pipeline = MODELS["random_forest"]
preprocessor = pipeline.named_steps["preprocessor"]
classifier = pipeline.named_steps["classifier"]
explainer = shap.TreeExplainer(classifier)
success_index = list(classifier.classes_).index("Success")


def explain(features: dict) -> list:
    encoded = preprocessor.transform(pd.DataFrame([features], columns=FEATURES))
    if hasattr(encoded, "toarray"):
        encoded = encoded.toarray()

    values = explainer.shap_values(encoded)
    if isinstance(values, list):          # older SHAP format
        values = values[success_index][0]
    else:
        values = values[0]
        if values.ndim == 2:              # one column per class
            values = values[:, success_index]

    names = preprocessor.get_feature_names_out()
    totals = {
        feature: sum(float(v) for n, v in zip(names, values) if n.startswith(feature + "_"))
        for feature in FEATURES
    }
    total_impact = sum(abs(v) for v in totals.values()) or 1

    factors = []
    for feature, value in totals.items():
        direction = "towards_success" if value > 0 else "towards_failure" if value < 0 else "neutral"
        label = feature.replace("_", " ").capitalize()
        answer = features[feature].replace("_", " ")
        factors.append({
            "feature": feature,
            "direction": direction,
            "relativeImpact": round(abs(value) / total_impact * 100, 2),
            "explanation": f"{label}: {answer}",
        })

    return sorted(factors, key=lambda f: f["relativeImpact"], reverse=True)