# Domain Pitfalls

**Domain:** Legal AI for contract intelligence and courtroom preparation
**Researched:** 2026-03-23

## Critical Pitfalls

Mistakes that cause rewrites or major issues.

### Pitfall 1: Retrieval provider lock-in to a sunset API
**What goes wrong:** Precedent search built around a provider that cannot support long-term growth.
**Why it happens:** Fast MVP choices become hardcoded into backend and prompt assumptions.
**Consequences:** Forced migration late in timeline; demo instability; reduced confidence from judges.
**Prevention:** Introduce provider abstraction from day one (`PrecedentProvider` interface).
**Detection:** Search endpoint includes provider-specific assumptions in schema and prompts.

### Pitfall 2: Hallucinated legal claims presented as authoritative
**What goes wrong:** Model invents cases/holdings or overstates clause interpretation.
**Why it happens:** Weak grounding and absent citation validation.
**Consequences:** Legal trust collapse; unsafe output; demo credibility damage.
**Prevention:** Citation-required response contracts + source snippet display + uncertainty labels.
**Detection:** Regression tests detect uncited assertions and mismatched references.

### Pitfall 3: Unbounded multi-agent token spend and latency
**What goes wrong:** Simulation costs and delays spike under repeated runs.
**Why it happens:** High-budget judge reasoning used too frequently without controls.
**Consequences:** Quota exhaustion, poor UX, and inconsistent demo runtime.
**Prevention:** Gate Pro model usage, cache repeated contexts, provide "fast mode".
**Detection:** P95 simulation latency and token dashboards trend upward week-over-week.

## Moderate Pitfalls

### Pitfall 1: OCR noise poisoning downstream extraction
**What goes wrong:** Garbled OCR text yields bad clause structures and weak retrieval.
**Prevention:** OCR quality score threshold + manual correction loop for low-confidence pages.

### Pitfall 2: Over-ambitious feature breadth in 4-week window
**What goes wrong:** Many partially complete screens, no reliable end-to-end core.
**Prevention:** Enforce P0 freeze and hard de-scope P2/P3 work until P0 is stable.

### Pitfall 3: Schema drift between mock and real responses
**What goes wrong:** UI works with mocks but breaks on live API payloads.
**Prevention:** Shared typed contracts and schema validation in CI for mock fixtures.

## Minor Pitfalls

### Pitfall 1: Weak legal disclaimers and responsible-AI messaging
**What goes wrong:** Users/judges perceive tool as giving legal advice.
**Prevention:** Persistent disclaimer in UI and output exports.

### Pitfall 2: Cold-start surprises during demo
**What goes wrong:** Cloud Run first request latency disrupts narrative.
**Prevention:** Warm-up ping and precomputed showcase case.

### Pitfall 3: Inconsistent citation UX
**What goes wrong:** Citations exist but are hard to inspect quickly.
**Prevention:** Click-through citation chips with page and clause jump.

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| Week 1 mock-first UI | Building visuals before contracts are stable | Lock JSON contracts and validate every fixture. |
| Week 2 ingestion/RAG | OCR/chunking quality too low for reliable retrieval | Add chunk quality checks and retrieval eval set. |
| Week 3 simulation | Pro-model overuse and unstable outputs | Add cost/latency guardrails and structured judge schema checks. |
| Week 4 deploy/demo | External API variance during recording | Precompute one canonical case and cache all retrievals. |

## Sources

- LexAI plan constraints, roadmap, and risk notes (`brainstroming/lexai_plan.pdf`) (HIGH)
- Gemini model lifecycle/deprecations context: https://ai.google.dev/gemini-api/docs/models (HIGH)
- Custom Search JSON API transition notice: https://developers.google.com/custom-search/v1/overview (HIGH)
- Cloud Run pricing/runtime behavior: https://cloud.google.com/run/pricing (HIGH)
- Firestore quotas for prototype limits: https://firebase.google.com/docs/firestore/quotas (HIGH)
