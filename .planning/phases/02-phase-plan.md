# LexAI Phase 2: Document Ingestion & RAG

## Goal
Replace the mock clause extraction and chat data with real API calls using Gemini 2.0 Flash. Accept a legal PDF, route it through Cloud Vision for OCR, parse it into logical clauses, evaluate risk with Gemini, compute embeddings using local FAISS, and then expose these via FastAPI to the frontend.

## Proposed Steps

### Step 1: GCP Service Setup
- Define GCP Cloud Vision `ocr_service.py` to parse incoming contracts.

### Step 2: LangGraph Ingestion Pipeline
- Build `doc_pipeline.py`.
- Define `ocr_node`, `chunk_node`, `extract_node` (Gemini Flash), `risk_node` (Gemini Flash), and `embed_node` (FAISS + `gemini-embedding-001`).
- Compile graph and define a FastAPI endpoint `/api/v1/cases/{case_id}/analyze` that executes this graph and updates Firestore or a local DB wrapper.

### Step 3: Local Vector DB (FAISS) Infrastructure
- Create `embedding_service.py` to manage FAISS index read/writes locally (saving to `.faiss` binaries) to bypass Vertex AI billing early on.

### Step 4: RAG Chat Integration
- Build `/api/v1/cases/{case_id}/chat` endpoint that converts queries into embeddings.
- Implement Cosine similarity search against the local FAISS index.
- Pass retrieved clauses as context into a Gemini Flash zero-shot prompt to answer and generate citations.
