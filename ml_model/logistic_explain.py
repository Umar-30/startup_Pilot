import joblib

from sklearn.model_selection import (
    train_test_split,
    StratifiedKFold,
    cross_val_score
)
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    classification_report,
    confusion_matrix,
    make_scorer
)

from load_data import load_data
from preprocess import build_preprocessor

from config import (
    FEATURE_COLUMNS,
    TARGET_COLUMN,
    MODEL_DIR,
    LOGISTIC_REGRESSION_PATH
)
from model_metadata import save_model_metadata


def main():

    # 1. Load dataset
    df = load_data()

    # 2. Select only ML features and target
    X = df[FEATURE_COLUMNS].copy()
    y = df[TARGET_COLUMN].copy()

    # 3. Validate feature structure
    if list(X.columns) != FEATURE_COLUMNS:
        raise ValueError("Incorrect feature columns detected.")

    if X.shape[1] != 13:
        raise ValueError(
            f"Expected 13 features, but received {X.shape[1]}."
        )

    print("\nFeature validation passed.")
    print("Features received by Logistic Regression:", X.shape[1])

    # 4. Validate outcome classes
    if y.nunique() != 2:
        raise ValueError("Training requires both outcome classes.")

    if y.value_counts().min() < 5:
        raise ValueError(
            "5-fold cross-validation requires at least "
            "5 records per outcome class."
        )

    # 5. Create pipeline
    model = Pipeline([
        ("preprocessor", build_preprocessor()),
        ("scaler", StandardScaler(with_mean=False)),
        ("classifier", LogisticRegression(
            max_iter=1000,
            class_weight="balanced",
            random_state=42
        ))
    ])

    # 6. Five-fold cross-validation
    cv = StratifiedKFold(
        n_splits=5,
        shuffle=True,
        random_state=42
    )

    print("\n========== 5-FOLD CROSS-VALIDATION ==========")

    scoring_methods = {
        "accuracy": "accuracy",
        "f1": make_scorer(
            f1_score,
            pos_label="Success"
        ),
        "roc_auc": "roc_auc"
    }

    for scoring_name, scoring_method in scoring_methods.items():

        scores = cross_val_score(
            model,
            X,
            y,
            cv=cv,
            scoring=scoring_method
        )

        print(
            f"{scoring_name.upper()}: "
            f"{scores.mean():.2%} "
            f"(+/- {scores.std():.2%})"
        )

    # 7. Split dataset
    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    # 8. Train
    model.fit(X_train, y_train)

    # 9. Predict
    predictions = model.predict(X_test)
    probabilities = model.predict_proba(X_test)

    classes = list(model.classes_)
    success_index = classes.index("Success")
    success_probabilities = probabilities[:, success_index]

    # 10. Evaluate
    print("\n========== LOGISTIC REGRESSION EVALUATION ==========")

    print(f"Accuracy:  {accuracy_score(y_test, predictions):.2%}")
    print(f"Precision: {precision_score(y_test, predictions, pos_label='Success', zero_division=0):.2%}")
    print(f"Recall:    {recall_score(y_test, predictions, pos_label='Success', zero_division=0):.2%}")
    print(f"F1-Score:  {f1_score(y_test, predictions, pos_label='Success', zero_division=0):.2%}")
    print(f"ROC-AUC:   {roc_auc_score((y_test == 'Success').astype(int), success_probabilities):.2%}")

    print("\nConfusion Matrix:")
    print(confusion_matrix(
        y_test,
        predictions,
        labels=["Failure", "Success"]
    ))

    print("\nClassification Report:")
    print(classification_report(
        y_test,
        predictions,
        labels=["Failure", "Success"],
        zero_division=0
    ))

    # 11. Display feature coefficients
    classifier = model.named_steps["classifier"]

    feature_names = (
        model.named_steps["preprocessor"]
        .get_feature_names_out()
    )

    coefficients = classifier.coef_[0]

    print("\n========== FEATURE COEFFICIENTS ==========")

    for name, coefficient in sorted(
        zip(feature_names, coefficients),
        key=lambda item: abs(item[1]),
        reverse=True
    ):
        print(f"{name}: {coefficient:.4f}")

    # Refit the deployable pipeline on every eligible record after evaluation.
    model.fit(X, y)

    # 12. Save model
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, LOGISTIC_REGRESSION_PATH)
    metadata_file = save_model_metadata(model, LOGISTIC_REGRESSION_PATH, df)

    print("\nLogistic Regression trained and saved successfully!")
    print("Model location:", LOGISTIC_REGRESSION_PATH)
    print("Model schema:", metadata_file)
    print("Dataset mode:", df.attrs.get("load_report", {}).get("dataset_mode"))


if __name__ == "__main__":
    main()