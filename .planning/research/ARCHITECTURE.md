# Architecture Patterns

**Domain:** AI-native legal intelligence platform
**Researched:** 2026-03-23

## Recommended Architecture

Five-layer architecture with strict boundaries:

1. Ingestion layer: file intake, OCR, chunking
2. Intelligence layer: extraction, risk scoring, embedding
3. Retrieval layer: vector lookup + grounded web/legal lookup
4. Reasoning layer: RAG chat + courtroom simulation graph
5. Interaction layer: dashboard, chat, voice, exhibits

This separation matches the plan and reduces rewrite risk when swapping retrieval providers or model versions.

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| `ingestion-service` | Upload handling, OCR, chunk creation | storage, processing queue, clause extractor |
| `clause-extractor` | Structured clause JSON generation | ingestion output, risk scorer, embedding service |
| `risk-scorer` | Multi-axis risk analysis per clause | clause store, dashboard API |
| `embedding-indexer` | Generate/store vectors and metadata | FAISS/Vertex index, retrieval API |
| `retrieval-gateway` | Top-K clause retrieval + precedent lookup | embeddings index, precedent source, chat/sim agents |
| `simulation-orchestrator` | Plaintiff -> Defence -> Judge workflow | retrieval gateway, model adapters, simulation store |
| `presentation-api` | Normalized DTOs for UI panels | firestore, simulation store, chat sessions |

### Data Flow

1. PDF upload triggers OCR and metadata extraction.
2. OCR text is chunked into clause-like segments.
3. Clause extraction returns typed legal clauses.
4. In parallel: risk scoring and embeddings generation.
5. Results are persisted for retrieval and dashboard rendering.
6. Chat/simulation requests fetch scoped context and run model workflows.
7. UI receives streamable updates and rendered exhibits.

## Patterns to Follow

### Pattern 1: Graph-Orchestrated Multi-Agent Reasoning
**What:** Use a typed state graph (LangGraph) for deterministic multi-step argument simulation.
**When:** Any workflow with required sequencing and inspectable intermediate state.
**Example:**
```typescript
// Conceptual flow (frontend trigger)
POST /api/v1/cases/:id/simulate
-> retrieve_context
-> plaintiff_agent
-> defence_agent
-> judge_agent
-> synthesize_strategy
-> persist + stream results
```

### Pattern 2: Retrieval Strategy Split by Query Intent
**What:** Route requests based on intent (single-doc deep read vs corpus semantic search vs live precedent).
**When:** Mixed legal workflows where one retrieval mechanism is insufficient.
**Example:**
```typescript
if (intent === "single_clause_explain") use FileSearchOrStructuredDocIndex();
if (intent === "cross_case_similarity") use VectorIndex();
if (intent === "latest_precedent") use WebGroundedSearch();
```

### Pattern 3: Mock-First Contract for Demo Reliability
**What:** Build UI against stable JSON contracts, then progressively replace with live endpoints.
**When:** Time-boxed build where demo continuity matters more than backend completeness.
**Example:**
```typescript
const useMock = process.env.NEXT_PUBLIC_USE_MOCK === "true";
return useMock ? mockData() : apiData();
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Monolithic "one prompt does everything"
**What:** Single giant prompt for extraction, risk, reasoning, and citation.
**Why bad:** Unstable outputs, poor debuggability, hard to validate.
**Instead:** Decompose into pipeline stages with schema checks per stage.

### Anti-Pattern 2: Tight coupling to deprecated APIs
**What:** Hardwiring precedent retrieval to Custom Search JSON API.
**Why bad:** API is closed to new customers and transition deadline exists.
**Instead:** Abstract precedent connector and support multiple providers.

### Anti-Pattern 3: Early production infra overbuild
**What:** Shipping Vertex/advanced multi-tenant controls before MVP proof.
**Why bad:** Burns schedule with low demo impact.
**Instead:** FAISS + Firestore + clear migration seams.

## Scalability Considerations

| Concern | At 100 users | At 10K users | At 1M users |
|---------|--------------|--------------|-------------|
| OCR throughput | Synchronous + light queue | Dedicated async workers + retries | Multi-region queueing + strict SLAs |
| Vector retrieval | FAISS file indexes | Managed vector service + sharding | Distributed vector infra + tiered indexes |
| Agent simulation cost | On-demand only | Rate-limit + caching judge outputs | Quota governance + usage plans |
| Citation reliability | Basic metadata mapping | Validation pipeline + regression tests | Formal eval framework + audit logs |

## Sources

- LexAI architecture sections from plan (`brainstroming/lexai_plan.pdf`) (HIGH)
- LangGraph overview docs: https://docs.langchain.com/oss/python/langgraph/overview (HIGH)
- Vertex AI Vector Search overview: https://docs.cloud.google.com/vertex-ai/docs/vector-search/overview (HIGH)
- Gemini embeddings/docs for retrieval task types: https://ai.google.dev/gemini-api/docs/embeddings (HIGH)
- Custom Search lifecycle notice: https://developers.google.com/custom-search/v1/overview (HIGH)
