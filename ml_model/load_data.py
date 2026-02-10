import pandas as pd
from config import DATASET_PATH

# Load dataset
df = pd.read_csv(DATASET_PATH)

# Quick check
print(df.head())
