# LexAI Master Prototype Implementation Plan

## 1. Goal Description
Build a reliable, high-impact prototype of **LexAI**—a legal intelligence platform tailored for Indian legal workflows—for the Google Solution Challenge 2026. The prototype demonstrates document ingestion, clause risk scoring, citation-grounded RAG, and a multi-agent courtroom simulation. 

## 2. System Impact & Scope
- **Frontend (Next.js 14, React, Tailwind):** Houses the Dashboard, UI visualizations (ECharts, D3.js, Mermaid.js), and mock data toggle hooks.
- **Backend (FastAPI, Python 3.12):** Orchestrates AI logic, exposed via REST APIs.
- **AI Orchestration (LangGraph):** Manages workflows (`doc_pipeline.py`, `courtroom.py`).

### Shortcuts & Tradeoffs
- **Risk:** API limits or generation issues breaking the demo.
- **Mitigation:** Use heavily mocked UI JSON toggles (`USE_MOCK=true`) for UI creation and safe demo fallbacks. Use local FAISS over Cloud Vertex AI. Limit Gemini Pro solely to the Judge Agent.

## 3. Architecture Structure
- `frontend/` -> Next.js application
- `backend/` -> FastAPI backend and LangGraph agents
- `mock/` -> JSON records for fallback and dev.
