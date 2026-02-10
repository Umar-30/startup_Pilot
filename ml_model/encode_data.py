# encode_data.py

import pandas as pd
from sklearn.preprocessing import OrdinalEncoder, LabelEncoder

# Import your config
from config import *

# Load dataset
df = pd.read_csv(DATASET_PATH)

# -------------------------
# 1. Encode Boolean columns (yes/no → 1/0)
# -------------------------
boolean_columns = ["technical_founder_present", "decision_authority_defined"]
for col in boolean_columns:
    df[col] = df[col].map({"yes": 1, "no": 0})

# -------------------------
# 2. Encode Ordinal columns
# -------------------------
# Define the order for ordinal columns
founding_team_order = ["solo", "small_team", "medium_team", "large_team"]
role_clarity_order = ["low", "medium", "high"]
problem_validation_order = ["assumed", "early_adopters", "prototype_tested", "interviewed_users"]

# Mapping of column → order
ordinal_mappings = {
    "founding_team_size_range": founding_team_order,
    "role_clarity_score": role_clarity_order,
    "problem_validation_level": problem_validation_order,
    "timeline_realism_score": ["over_optimistic", "moderate", "realistic"]
}

for col, order in ordinal_mappings.items():
    enc = OrdinalEncoder(categories=[order])
    df[col] = enc.fit_transform(df[[col]])

# -------------------------
# 3. Encode categorical columns (no intrinsic order)
# -------------------------
categorical_columns = [
    "founders_prior_startup_experience",
    "market_competition_awareness",
    "target_customer_definition_clarity",
    "value_proposition_specificity",
    "execution_plan_detail_level",
    "resource_availability_level",
    "early_metrics_defined"
]

for col in categorical_columns:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])

# -------------------------
# 4. Encode target column
# -------------------------
le_target = LabelEncoder()
df[TARGET_COLUMN] = le_target.fit_transform(df[TARGET_COLUMN])

# -------------------------
# 5. Save encoded dataset (optional)
# -------------------------
df.to_csv("data/encoded_startup_data.csv", index=False)
print("Encoding complete. Encoded dataset saved as 'encoded_startup_data.csv'.")
print(df.head())

