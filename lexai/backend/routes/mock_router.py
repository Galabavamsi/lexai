from fastapi import APIRouter
import json
import asyncio
import os

mock_router = APIRouter(prefix="/api/v1/mock")

# Calculate absolute path to the mock data folder
# Directory structure: google-solution/lexai/backend/ → go up 2 levels = google-solution/lexai/
# all_cases.json lives in google-solution/mock/ (one level above lexai)
BASE_DIR  = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # google-solution/lexai
ROOT_DIR  = os.path.dirname(BASE_DIR)                                      # google-solution
MOCK_DIR  = os.path.join(ROOT_DIR, "mock")      # google-solution/mock  (all_cases.json lives here)
MOCK_DIR2 = os.path.join(BASE_DIR, "mock")      # google-solution/lexai/mock (legacy individual files)

def load_mock_json(filename: str):
    # Try the root-level mock dir first (has all_cases.json)
    for d in [MOCK_DIR, MOCK_DIR2]:
        file_path = os.path.join(d, filename)
        if os.path.exists(file_path):
            with open(file_path, "r", encoding="utf-8") as f:
                return json.load(f)
    return {"error": f"Mock file {filename} not found in {MOCK_DIR} or {MOCK_DIR2}"}

@mock_router.get("/cases")
async def mock_get_cases():
    await asyncio.sleep(0.5)  # Simulate network hop
    all_cases = load_mock_json("all_cases.json")
    if isinstance(all_cases, list):
        # Return just the summary data for the sidebar list
        return [{"id": c.get("id"), "title": c.get("title"), "shortTitle": c.get("shortTitle"), "court": c.get("court"), "type": c.get("type")} for c in all_cases]
    return []

@mock_router.get("/cases/{case_id}")
async def mock_get_case(case_id: str):
    await asyncio.sleep(0.8)  # Simulate network hop
    all_cases = load_mock_json("all_cases.json")
    if isinstance(all_cases, list):
        for c in all_cases:
            if c.get("id") == case_id:
                return c
    return {"error": "Case not found"}

@mock_router.post("/cases/{case_id}/simulate")
async def mock_simulate(case_id: str):
    # Simulate the multi-agent debate dramatic wait
    await asyncio.sleep(3)  
    all_cases = load_mock_json("all_cases.json")
    if isinstance(all_cases, list):
        for c in all_cases:
            if c.get("id") == case_id:
                return c.get("simulation")
    return {"error": "Simulation not found"}

@mock_router.post("/cases/{case_id}/chat")
async def mock_chat(case_id: str, query: str):
    await asyncio.sleep(1)
    all_cases = load_mock_json("all_cases.json")
    case_data = next((c for c in all_cases if c["id"] == case_id), None) if isinstance(all_cases, list) else None
    
    if not case_data:
        return {"answer": "Error: Case not found for chat.", "citations": []}

    lower_query = query.lower()
    if "indemn" in lower_query or "trust" in lower_query:
        cl = next((c for c in case_data.get("clauses", []) if "Indemn" in c["title"] or "Trust" in c["title"]), None)
        answer = f"{cl['aiNote'] if cl else 'Indemnification analysis'}\n\nBest argument: strike the clause as commercially unreasonable."
        citations = ["p.63", "p.4"]
    elif "risk" in lower_query or "danger" in lower_query or "clause" in lower_query:
        high_risk = [c for c in case_data.get("clauses", []) if c["risk"] >= 70]
        answer = "Top risks:\n" + "\n".join(f"• {c['title']} ({c['risk']}%): {c['aiNote']}" for c in high_risk)
        citations = ["p.12"]
    elif "prece" in lower_query or "case law" in lower_query:
        precs = case_data.get("precedents", [])
        answer = "Top precedents:\n" + "\n\n".join(f"{i+1}. {p['title']} ({p['court']}, {p['year']}) — {p['rel']}\n   {p['snippet'][:100]}…" for i, p in enumerate(precs))
        citations = []
    elif "strateg" in lower_query or "recommend" in lower_query:
        answer = f"Strategy Brief:\n{case_data.get('simulation', {}).get('brief')}"
        citations = []
    else:
        answer = f"Based on my analysis of all {case_data.get('documents')} documents in {case_data.get('shortTitle')}, the primary concern is the highest risk clause. Shall I elaborate on any specific clause or precedent?"
        citations = []

    return {"answer": answer, "citations": citations}
