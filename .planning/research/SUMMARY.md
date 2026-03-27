# Research Summary: LexAI

**Domain:** Legal intelligence platform (contract analysis + precedent retrieval + courtroom simulation)
**Researched:** 2026-03-23
**Overall confidence:** MEDIUM-HIGH

## Executive Summary

The attached LexAI plan is strong as a challenge-oriented architecture: it has a clear technical narrative, a defendable innovation moat (multi-agent courtroom simulation), and a realistic MVP path using mock-first development. The plan is especially aligned with scoring dimensions that reward technical depth and originality.

The architecture choice is directionally correct: FastAPI + Next.js + LangGraph + Gemini + Firestore/Cloud stack gives fast build velocity with enough sophistication for a high-impact demo. The biggest architecture strength is separation of ingestion, retrieval, reasoning, and interaction layers, which prevents later rewrites when model or infrastructure choices change.

The most important ecosystem correction is retrieval strategy for precedents. The plan leans on Google Custom Search JSON API, but official docs now indicate this API is closed to new customers and has a transition window. Precedent search should be abstracted so LexAI can swap provider(s) without touching core reasoning flows.

Cost and quota assumptions are mostly reasonable for prototype scale. Firestore and Cloud Run free tiers are sufficient for demo-level usage, and OCR pricing remains manageable for a small corpus. The risk is not baseline cost; it is uncontrolled high-reasoning agent usage and provider dependency.

## Key Findings

**Stack:** Keep the proposed Python/TypeScript/Google stack, but replace hard dependency on Custom Search JSON API with provider abstraction and migration path.
**Architecture:** Five-layer architecture with graph-orchestrated agents is appropriate and should be retained.
**Critical pitfall:** Precedent retrieval dependency risk (API lifecycle) is now the highest external risk.

## Implications for Roadmap

Based on research, suggested phase structure:

1. **Phase 1: Contract-Driven MVP Core** - establish stable contracts and end-to-end reliability first.
   - Addresses: Upload/OCR, clause extraction, risk dashboard, citation-first chat
   - Avoids: mock/live schema drift and over-scoped UI

2. **Phase 2: Retrieval Hardening** - make precedent and vector retrieval resilient.
   - Addresses: cross-document search, legal precedent grounding
   - Avoids: lock-in to sunset APIs and brittle retrieval quality

3. **Phase 3: Courtroom Simulation** - add multi-agent value once context quality is stable.
   - Addresses: plaintiff/defence/judge workflow, argument scoring, strategy brief
   - Avoids: expensive/unstable outputs from weak retrieval context

4. **Phase 4: Demo Reliability & Deployment** - optimize for judgment-day execution.
   - Addresses: fallback paths, deployment warming, recording-safe flow
   - Avoids: runtime failures and cold-start disruptions

**Phase ordering rationale:** Retrieval quality must precede simulation quality. Simulation built on weak context creates impressive visuals but poor legal substance. Therefore, ingestion + retrieval reliability comes before advanced agent choreography.

**Research flags for phases:**
- Phase 2: Likely needs deeper research (replacement strategy for Custom Search API and long-term precedent sources).
- Phase 3: Likely needs deeper research (evaluation harness for argument quality and hallucination control).
- Phase 1 and 4: Standard patterns, unlikely to need major additional research.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Verified against current official docs for major services/models. |
| Features | MEDIUM-HIGH | Strongly grounded in plan, but legal-market expectations vary by jurisdiction/user segment. |
| Architecture | HIGH | Plan architecture is coherent and aligns with current agent/RAG best practices. |
| Pitfalls | HIGH | Critical external dependency risk and operational failure modes are clearly identifiable. |

## Gaps to Address

- Exact replacement path for live precedent search once Custom Search JSON API is unavailable for new projects.
- Ground-truth evaluation dataset for Indian legal citation accuracy and argument validity.
- Explicit governance policy for when AI output must be human-verified before courtroom use.

