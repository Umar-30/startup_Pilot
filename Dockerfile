# Builds the FastAPI backend only. web_app/ is not included.
FROM python:3.12-slim

# OpenMP runtime used by scikit-learn
RUN apt-get update && apt-get install -y --no-install-recommends libgomp1 && rm -rf /var/lib/apt/lists/*

ENV PYTHONUNBUFFERED=1
WORKDIR /app

COPY Back_end/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# The backend loads its code and models from ../ml_model
COPY Back_end/app ./Back_end/app
COPY ml_model ./ml_model

CMD ["sh", "-c", "exec uvicorn app.main:app --app-dir Back_end --host 0.0.0.0 --port ${PORT:-8000}"]
