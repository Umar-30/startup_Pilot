# logistic_explain.py

import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import joblib

from config import TARGET_COLUMN, TEAM_CAPABILITY_COLUMNS, MARKET_REALITY_COLUMNS, EXECUTION_READINESS_COLUMNS

# --------------------------------------------------
# 1. Load the encoded dataset
# --------------------------------------------------
df = pd.read_csv("data/startup_dataset_encoded.csv")

# --------------------------------------------------
# 2. Define features and target
# --------------------------------------------------
feature_columns = TEAM_CAPABILITY_COLUMNS + MARKET_REALITY_COLUMNS + EXECUTION_READINESS_COLUMNS
X = df[feature_columns]
y = df[TARGET_COLUMN]

# --------------------------------------------------
# 3. Split dataset (80% train, 20% test)
# --------------------------------------------------
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# --------------------------------------------------
# 4. Optional: scale features for logistic regression
# --------------------------------------------------
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# --------------------------------------------------
# 5. Train Logistic Regression for explainability
# --------------------------------------------------
logreg = LogisticRegression(max_iter=1000)
logreg.fit(X_train_scaled, y_train)

# --------------------------------------------------
# 6. Print coefficients (feature influence)
# --------------------------------------------------
coefficients = pd.DataFrame({
    "Feature": feature_columns,
    "Coefficient": logreg.coef_[0]
}).sort_values(by="Coefficient", key=abs, ascending=False)

print("Feature influence (sorted by absolute impact):")
print(coefficients)

# --------------------------------------------------
# 7. Optional: feature importance summary by index
# --------------------------------------------------
team_coef = coefficients[coefficients["Feature"].isin(TEAM_CAPABILITY_COLUMNS)]["Coefficient"].sum()
market_coef = coefficients[coefficients["Feature"].isin(MARKET_REALITY_COLUMNS)]["Coefficient"].sum()
execution_coef = coefficients[coefficients["Feature"].isin(EXECUTION_READINESS_COLUMNS)]["Coefficient"].sum()

print("\nOverall influence by indices:")
print(f"Team Capability: {team_coef:.3f}")
print(f"Market Reality: {market_coef:.3f}")
print(f"Execution Readiness: {execution_coef:.3f}")

# --------------------------------------------------
# 8. Save Logistic Regression model and scaler
# --------------------------------------------------
joblib.dump(logreg, "models/logistic_regression_model.pkl")
joblib.dump(scaler, "models/logistic_scaler.pkl")

print("\n💾 Logistic Regression model saved at: models/logistic_regression_model.pkl")
print("💾 Scaler saved at: models/logistic_scaler.pkl")
