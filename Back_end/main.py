from fastapi import FastAPI

app = FastAPI(title="StartupPilot API")


@app.get("/health")
def health():
    return {"status": "healthy"}