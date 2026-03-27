# LexAI Phase 1: Setup & Mock UI Plan

## Goal
Establish the foundational Next.js frontend and FastAPI backend without tying them to real Gemini APIs right away. 
By generating realistic mock JSON responses, we can build 100% of the UI screens and ensure they correctly visualize risk heatmaps, timelines, and chat without incurring API latency or costs during UI development.

## Proposed Steps

### Step 1: Initialize Monorepo Structure
- `d:\google-solution\lexai\frontend` -> Next.js 14 App Router, Tailwind, TypeScript.
- `d:\google-solution\lexai\backend` -> FastAPI, Python 3.12.
- `d:\google-solution\lexai\mock` -> Shared mock JSON directory.

### Step 2: Install UI Libraries
- Install ECharts, D3, Recharts, Mermaid.js for visual exhibits.
- Configure Tailwind for a clean, sharp, "Legal OS" aesthetic (dark mode, crisp borders).

### Step 3: Scaffold Mock JSON Data
- Create `.json` records structurally representing real data expected from Gemini later (e.g. Risk score objects, Simulated Courtroom Judge JSON object).

### Step 4: Build Core Features UI
- Build `RiskHeatmap` component to display 4-dimensional risk ratings.
- Build `ChatInterface` to show grounded citations.
- Build `SimulationViewer` parsing Mermaid string sequences to actual SVG visuals.
- Build `Dashboard` encompassing it all.

### Step 5: FastAPI Mock Setup
- Define FastAPI routes mapping straight to the local JSON mocks to test frontend data fetching and loading states.
- Introduce `asyncio.sleep` to mimic inference wait times.
