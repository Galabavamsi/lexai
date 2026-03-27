# Technology Stack

**Project:** LexAI (Legal Intelligence & Courtroom Simulation)
**Researched:** 2026-03-23

## Recommended Stack

### Core Framework
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Next.js | 14.x | Web app + dashboard | Fast App Router workflow, excellent demo velocity, easy Vercel deploy for hackathon constraints. |
| FastAPI | 0.110+ | API and orchestration backend | Strong Python ecosystem for AI orchestration, async endpoints, and quick schema-first APIs with Pydantic. |
| LangGraph | 0.2+ | Multi-agent workflow orchestration | Explicit state graph and deterministic Plaintiff -> Defence -> Judge sequencing for courtroom simulation. |
| TypeScript | 5.x | Frontend type safety | Reduces runtime errors in complex UI states (mock/live toggle, citations, simulation outputs). |

### Database
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Firestore (Native mode) | Managed | Case metadata, clauses, simulation/session records | Real-time updates, generous free tier for prototype volumes, low ops overhead. |
| FAISS (prototype) | 1.8+ | Local vector index | Zero-cost local iteration and predictable behavior for MVP; easy swap later for managed serving. |

### Infrastructure
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Cloud Run | Gen2 | Backend hosting | Good fit for containerized FastAPI; free tier usually enough for demo traffic. |
| Cloud Storage | Managed | Raw PDFs and derived artifacts | Simple object storage with enough free capacity for demo corpus. |
| Cloud Vision API | v1 | OCR for scanned legal docs | Better reliability on mixed-quality PDFs than naive text extraction. |
| Firebase Auth | Managed | Prototype auth/RBAC | Rapid auth integration without building auth infrastructure from scratch. |

### Supporting Libraries
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Gemini API (`gemini-2.5-flash` / `gemini-2.5-pro`) | Current | Extraction, reasoning, simulation judge | Flash for throughput-heavy tasks; Pro for sparse high-stakes reasoning (judge/evaluator). |
| `gemini-embedding-001` (or migrate to `gemini-embedding-2-preview`) | Current | Semantic retrieval | Keep `-001` for MVP stability; adopt `-2-preview` if multimodal retrieval is needed. |
| ECharts + D3 + Mermaid | Current | Legal visual exhibits | Use ECharts for fast charts, D3 for custom graphs, Mermaid for argument flow diagrams. |
| WeasyPrint | 62+ | PDF export of exhibits/briefs | Use after MVP core is stable; defer if timeline is tight. |

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Precedent search API | Gemini Google Search grounding / Vertex AI Search path | Google Custom Search JSON API | Closed to new customers and scheduled transition window; high roadmap risk for new projects. |
| Vector serving (prod) | Vertex AI Vector Search | Self-hosted pgvector/Qdrant | Better Google-stack story for challenge scoring and less infra ops in evaluation demo. |
| Backend framework | FastAPI | Node/Express | Python has stronger immediate AI/agent ecosystem and simpler orchestration code for this design. |
| Agent orchestration | LangGraph | Ad-hoc loops in app code | Harder to debug/trace, weaker guarantees for deterministic multi-agent sequencing. |

## Installation

```bash
# Backend core
pip install fastapi uvicorn langgraph langchain google-genai pydantic
pip install faiss-cpu numpy python-dotenv redis
pip install google-cloud-vision google-cloud-firestore google-cloud-storage

# Frontend core
npm install next react react-dom typescript
npm install echarts echarts-for-react d3 mermaid katex reactflow
```

## Sources

- LexAI master plan PDF extracted from workspace (`brainstroming/lexai_plan.pdf`) (HIGH)
- Gemini models docs (updated 2026-03-10): https://ai.google.dev/gemini-api/docs/models (HIGH)
- Gemini embeddings docs (updated 2026-03-18): https://ai.google.dev/gemini-api/docs/embeddings (HIGH)
- Firestore quotas (updated 2026-03-20): https://firebase.google.com/docs/firestore/quotas (HIGH)
- Cloud Run pricing/free tier: https://cloud.google.com/run/pricing (HIGH)
- Cloud Vision pricing: https://cloud.google.com/vision/pricing (HIGH)
- Vertex AI Vector Search overview (updated 2026-03-16): https://docs.cloud.google.com/vertex-ai/docs/vector-search/overview (HIGH)
- Custom Search JSON API overview (updated 2026-02-18): https://developers.google.com/custom-search/v1/overview (HIGH)
