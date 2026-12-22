# Dataset mode switching

The feature names and order are stable in both modes: the same 13 columns in `dataset_schema.py`.

## Development mode (current)

1. In `ml_model/config.py`, set `DATASET_MODE = "development"`.
2. Keep `ml_model/data/startup_data.csv` in place.
3. From the `ml_model` directory run:

   ```bash
   python train_all.py
   ```

## Research mode (when the research file is ready)

1. Put `startup_research_data.csv` in `ml_model/data/`.
2. Confirm it contains all six research metadata columns, the same 13 feature columns, and `Outcome`.
3. In `ml_model/config.py`, change only `DATASET_MODE = "research"`.
4. From the `ml_model` directory run:

   ```bash
   python train_all.py
   ```

5. Restart the FastAPI server.

The loader validates research metadata and dates. Only `verification_status = verified` rows are eligible for model training; `pending` and `rejected` rows remain in the CSV but are excluded. Verified rows with a blank or explicit missing-information token (`unknown`, `not sure`, `not available`, `n/a`, `na`, `null`, `tbd`) in any of the 13 model features are also excluded rather than guessed or encoded as a model category.

Research-mode category vocabularies are discovered from the remaining verified, complete rows. Both model pipelines learn their categories from the selected training data and save matching `.meta.json` sidecars. The API reads those sidecars and validates prediction inputs against the active trained models. The API does not accept a `dataset_mode` in each prediction request.

## API

Run from `Back_end`:

```bash
uvicorn main:app --reload
```

- `GET /health` — API process health.
- `GET /api/model-info` — active trained mode and accepted feature values.
- `POST /api/predict` — model prediction.
- `POST /api/predict/explain` — model prediction plus Random Forest SHAP factors.

Example request shape (use values returned by `/api/model-info`):

```json
{
  "features": {
    "founders_prior_startup_experience": "mixed",
    "technical_founder_present": "yes",
    "founding_team_size_range": "small_team",
    "role_clarity_score": "high",
    "decision_authority_defined": "yes",
    "problem_validation_level": "prototype_tested",
    "market_competition_awareness": "clear_known_competitors",
    "target_customer_definition_clarity": "very_clear",
    "value_proposition_specificity": "highly_unique",
    "execution_plan_detail_level": "milestone_based",
    "resource_availability_level": "adequate",
    "timeline_realism_score": "realistic",
    "early_metrics_defined": "yes"
  }
}
```

Train both models together. Do not train one model in development mode and the other in research mode. Restart the API after training so it loads the newly saved models and metadata.

## Important limits

- The research CSV is not included until it has been collected. Research mode therefore cannot be fully exercised yet.
- This makes dataset loading, vocabulary discovery, training, and the model-facing API mode-compatible. It does not invent a mapping from the website's detailed questionnaire answers to the 13 model features. That mapping must be explicitly designed and tested before the Next.js questionnaire can call `/api/predict` end to end.
- Keep the Python package versions used to train and serve the `.pkl` models identical. Scikit-learn model files are not guaranteed to work across versions.
