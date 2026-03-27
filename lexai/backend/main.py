from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from routes.mock_router import mock_router

app = FastAPI(title="LexAI Backend Prototype", version="0.1.0")

# Setup CORS for the frontend (Next.js runs on 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MOCK_MODE = os.getenv("MOCK_MODE", "true").lower() == "true"

# Register standard mock routes for prototyping
app.include_router(mock_router)

@app.get("/")
def health_check():
    return {"status": "ok", "mock_mode": MOCK_MODE}

if __name__ == "__main__":
    import uvicorn
    # Typically run with `uvicorn main:app --reload`
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
