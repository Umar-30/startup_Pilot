import numpy as np
import pandas as pd
import shap

from app.services.model_loader import load_models
from app.schemas.prediction import PredictionRequest

from dataset_schema import FEATURE_COLUMNS


# -------------------------------------------------
# GENERAL HELPERS
# -------------------------------------------------

def to_dense(data):
    """Convert sparse or object data into numeric NumPy arrays."""

    if hasattr(data, "toarray"):
        data = data.toarray()

    return np.asarray(data, dtype=float)


def get_class_probabilities(model, raw_data):
    """Return prediction and probabilities using actual class order."""

    prediction = str(model.predict(raw_data)[0])

    probabilities = model.predict_proba(raw_data)[0]

    classes = list(model.classes_)

    success_index = classes.index("Success")
    failure_index = classes.index("Failure")

    return {
        "prediction": prediction,
        "probabilities": {
            "success": round(
                float(probabilities[success_index]), 6
            ),
            "failure": round(
                float(probabilities[failure_index]), 6
            )
        }
    }


def get_feature_groups(preprocessor):
    """Map encoded columns back to their original features."""

    groups = {}
    start = 0

    for feature, categories in zip(
        FEATURE_COLUMNS,
        preprocessor.categories_
    ):
        end = start + len(categories)

        groups[feature] = list(range(start, end))

        start = end

    return groups


def format_factors(contributions, contribution_type):
    """Format contributions for all original 13 features."""

    total_impact = sum(
        abs(value)
        for value in contributions.values()
    )

    factors = []

    for feature in FEATURE_COLUMNS:

        value = float(contributions[feature])

        relative_impact = (
            0.0
            if total_impact == 0
            else abs(value) / total_impact * 100
        )

        if value > 0:
            direction = "towards_success"

        elif value < 0:
            direction = "towards_failure"

        else:
            direction = "neutral"

        factors.append({
            "name": feature,
            "contribution": round(value, 6),
            "relative_impact_percent": round(
                relative_impact, 2
            ),
            "direction": direction
        })

    return {
        "contribution_type": contribution_type,
        "factors": factors
    }


# -------------------------------------------------
# RANDOM FOREST EXPLANATION
# -------------------------------------------------

def explain_random_forest(model, transformed_data):

    preprocessor = model.named_steps["preprocessor"]
    classifier = model.named_steps["classifier"]

    # IMPORTANT:
    # SHAP requires numeric input.
    # Convert object/sparse data into numeric NumPy data.
    transformed_data = to_dense(transformed_data)

    explainer = shap.TreeExplainer(classifier)

    shap_values = explainer.shap_values(
        transformed_data
    )

    classes = list(model.classes_)
    success_index = classes.index("Success")

    # Handle older SHAP output format.
    if isinstance(shap_values, list):

        success_values = np.asarray(
            shap_values[success_index]
        )[0]

    else:

        success_values = np.asarray(shap_values)

        # Newer SHAP output:
        # (samples, features, classes)
        if success_values.ndim == 3:

            success_values = success_values[
                0, :, success_index
            ]

        # Older binary output:
        # (samples, features)
        elif success_values.ndim == 2:

            success_values = success_values[0]

        else:
            raise ValueError(
                "Unexpected Random Forest SHAP output shape: "
                f"{success_values.shape}"
            )

    # Validate encoded feature count.
    if len(success_values) != transformed_data.shape[1]:
        raise ValueError(
            "SHAP feature count does not match "
            "the encoded input feature count."
        )

    groups = get_feature_groups(preprocessor)

    contributions = {}

    # Aggregate encoded contributions into original features.
    for feature, indices in groups.items():

        contributions[feature] = float(
            np.sum(success_values[indices])
        )

    return format_factors(
        contributions,
        "shap_value"
    )


# -------------------------------------------------
# LOGISTIC REGRESSION EXPLANATION
# -------------------------------------------------

def explain_logistic_regression(model, raw_data):

    preprocessor = model.named_steps["preprocessor"]
    scaler = model.named_steps["scaler"]
    classifier = model.named_steps["classifier"]

    # Apply the same transformations used during training.
    encoded_data = preprocessor.transform(raw_data)

    scaled_data = to_dense(
        scaler.transform(encoded_data)
    )

    classes = list(model.classes_)

    success_index = classes.index("Success")

    coefficients = np.asarray(
        classifier.coef_[0],
        dtype=float
    )

    # Binary Logistic Regression coefficients represent
    # the second class in classifier.classes_.
    direction_multiplier = (
        1 if success_index == 1 else -1
    )

    oriented_coefficients = (
        coefficients * direction_multiplier
    )

    # Calculate encoded feature contributions.
    encoded_contributions = (
        scaled_data[0] * oriented_coefficients
    )

    groups = get_feature_groups(preprocessor)

    contributions = {}

    # Aggregate encoded contributions into original features.
    for feature, indices in groups.items():

        contributions[feature] = float(
            np.sum(encoded_contributions[indices])
        )

    return format_factors(
        contributions,
        "log_odds_contribution"
    )


# -------------------------------------------------
# MAIN PREDICTION SERVICE
# -------------------------------------------------

def predict_startup(request: PredictionRequest):

    models = load_models()

    # Prepare the original 13 input features.
    raw_data = pd.DataFrame(
        [request.features],
        columns=FEATURE_COLUMNS
    )

    # =============================================
    # RANDOM FOREST
    # =============================================

    rf_model = models["random_forest"]

    rf_result = get_class_probabilities(
        rf_model,
        raw_data
    )

    rf_transformed = rf_model.named_steps[
        "preprocessor"
    ].transform(raw_data)

    rf_explanation = explain_random_forest(
        rf_model,
        rf_transformed
    )

    # =============================================
    # LOGISTIC REGRESSION
    # =============================================

    lr_model = models["logistic_regression"]

    lr_result = get_class_probabilities(
        lr_model,
        raw_data
    )

    lr_explanation = explain_logistic_regression(
        lr_model,
        raw_data
    )

    # =============================================
    # COMBINED RESPONSE
    # =============================================

    return {
        "success": True,

        "random_forest": {
            **rf_result,
            **rf_explanation
        },

        "logistic_regression": {
            **lr_result,
            **lr_explanation
        }
    }