# train_model.py

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib

from config import (
    TARGET_COLUMN,
    TEAM_CAPABILITY_COLUMNS,
    MARKET_REALITY_COLUMNS,
    EXECUTION_READINESS_COLUMNS
)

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
# 3. Split into training and testing sets
# --------------------------------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print("Training features shape:", X_train.shape)
print("Testing features shape:", X_test.shape)
print("Training labels shape:", y_train.shape)
print("Testing labels shape:", y_test.shape)

# --------------------------------------------------
# 4. Initialize Random Forest model
# --------------------------------------------------
rf_model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

# --------------------------------------------------
# 5. Train the model ✅
# --------------------------------------------------
rf_model.fit(X_train, y_train)
print("\n✅ Random Forest model training completed")

# --------------------------------------------------
# 6. Evaluate the model
# --------------------------------------------------
y_pred = rf_model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)
print("\nModel Accuracy:", accuracy)
print("\nClassification Report:")
print(classification_report(y_test, y_pred))

# --------------------------------------------------
# 7. Save the trained model
# --------------------------------------------------
joblib.dump(rf_model, "models/startup_success_model.pkl")
print("\n💾 Random Forest Model saved at: models/startup_success_model.pkl")
