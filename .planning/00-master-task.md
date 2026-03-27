# LexAI Master Prototype Tasks

## Phase 1: Project Setup & Mock UI
- [x] Initialize Next.js (Frontend) and FastAPI (Backend) projects.
- [x] Create mock data directory and JSON files (`case_overview.json`, `clauses.json`, `simulation.json`, etc.).
- [x] Build core UI components: Dashboard, Risk Heatmap (ECharts), Case Timeline (D3), Court Simulation UI.
- [x] Implement mock data toggle mechanism (`USE_MOCK` hook) for fast UI iteration.
- [x] Build FastAPI mock routes `/api/v1/mock/*` to simulate latency and verify frontend flow.

## Phase 2: Document Ingestion & RAG
- [ ] Integrate Google Cloud Vision API for PDF OCR.
- [ ] Develop LangGraph document pipeline (`doc_pipeline.py`) with Chunking and Clause Extraction nodes.
- [ ] Use `gemini-2.0-flash` for extraction and risk scoring (Free Tier).
- [ ] Implement FAISS local vector store for document embeddings (Shortcut: replacing Vertex AI Vector Search).
- [ ] Wire RAG Chat endpoint to query FAISS and return Gemini responses with citations.

## Phase 3: Courtroom Simulation Engine
- [ ] Develop LangGraph courtroom pipeline (`courtroom.py`).
- [ ] Implement Plaintiff and Defence Agents using `gemini-2.0-flash`.
- [ ] Implement Judge Agent using `gemini-2.5-pro` (Credit Budgeted).
- [ ] Stream Mermaid sequence diagrams and scoring to the frontend Simulation UI.

## Phase 4: Integration & Hardening
- [ ] Replace mock routes with real FastAPI integrations on the frontend.
- [ ] Implement automatic mock fallbacks on API timeouts.
- [ ] Conduct end-to-end rehearsal with the designated 40-page demo PDF.
