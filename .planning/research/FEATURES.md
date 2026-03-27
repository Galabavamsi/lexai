# Feature Landscape

**Domain:** Legal intelligence + contract risk + courtroom preparation
**Researched:** 2026-03-23

## Table Stakes

Features users expect. Missing = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Document upload + OCR | Legal work is PDF-first and often scanned | Med | Must support imperfect scans; OCR quality controls trust. |
| Clause extraction with citations | Lawyers need exact textual grounding | Med | Clause IDs + page references are non-negotiable in legal UX. |
| Risk scoring dashboard | Users want quick triage before deep read | Med | Keep explainability visible (why score is high). |
| RAG chat over case docs | Conversational review is baseline expectation now | Med | Answers must always show page/section citations. |
| Precedent retrieval | Legal argument quality depends on precedent context | Med/High | Retrieval source strategy needs update due Custom Search lifecycle risk. |
| Timeline/deadline view | Matter management is central to legal workflows | Low/Med | Combines legal events and filing deadlines. |

## Differentiators

Features that set product apart. Not expected, but valued.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Multi-agent courtroom simulation (Plaintiff/Defence/Judge) | Converts passive analysis into adversarial prep | High | This is LexAI's strongest innovation signal for judging panels. |
| Argument scoring + weakness map | Gives tactical next steps, not just summaries | High | Needs robust prompt and schema discipline. |
| Programmatic legal exhibits (Mermaid/D3/ECharts) | Courtroom-ready visual storytelling | Med/High | Strong demo impact; useful in real hearings. |
| Voice legal assistant | Hands-free review and prep | Med | Keep scope narrow for MVP: short command-response loops. |

## Anti-Features

Features to explicitly NOT build.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Broad full-practice ERP (billing, CRM, case accounting) | Dilutes core legal-intelligence thesis and timeline | Stay focused on document intelligence + argument prep. |
| Fine-tuning custom legal LLM in hackathon window | High effort, uncertain payoff, infra-heavy | Use prompting + retrieval + schema validation. |
| Building all visual exhibit types early | Demo risk from unfinished breadth | Ship 3-4 exhibits deeply (risk heatmap, timeline, argument flow, clause graph). |
| Production-grade multi-tenant enterprise controls in MVP | Compliance-heavy and out of scope for challenge timeline | Implement minimal auth + explicit disclaimer + safe demo data. |

## Feature Dependencies

```text
Upload/OCR -> Clause extraction -> Risk scoring -> RAG chat
Clause extraction + embeddings -> Semantic search -> Courtroom simulation context
Simulation output -> Visual exhibits (argument flow + score charts)
```

## MVP Recommendation

Prioritize:
1. Upload + OCR + clause extraction with citations
2. Risk dashboard + case timeline
3. Multi-agent courtroom simulation (single happy path)

Defer: Full voice workflow and full exhibit library: these are high polish, not core proof of value.

## Sources

- LexAI plan sections: core pillars, P0/P1 checklist, roadmap (`brainstroming/lexai_plan.pdf`) (HIGH)
- Gemini API docs for model/tool capability scope: https://ai.google.dev/gemini-api/docs/models (HIGH)
- Custom Search JSON API lifecycle notice: https://developers.google.com/custom-search/v1/overview (HIGH)
