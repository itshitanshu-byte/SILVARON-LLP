# SILVARON LLP — EPC & Infrastructure Platform (Node.js)

A reference-inspired enterprise Engineering, Procurement, and Construction (EPC) web application built with **Node.js** (zero external dependencies) and an interactive vanilla HTML/CSS/JS frontend.

## Quick Start

```powershell
cd "C:\Users\itspe\.gemini\antigravity\scratch\tata project"
npm start
```

Then open: `http://localhost:3000`

## Implemented Features & Working Endpoints

- **Dynamic Showcase & Portfolio (`GET /api/overview`, `GET /api/projects`)**:
  - 4-slide hero project carousel with controls and pause/resume.
  - 8 infrastructure sectors with live capability spotlight and one-click project filtering.
  - Filterable portfolio by sector, status (`Completed` / `Ongoing`), and text search.
  - Project Case Study Modal + downloadable engineering briefs (`GET /api/projects/:id/brief`).
- **5-Stage EPC Lifecycle & Interactive ESG Calculator**:
  - Concept-to-commissioning interactive stepper.
  - Green-EPC CO₂e abatement calculator with one-click pre-fill into the RFP form.
- **Careers & Applications (`GET /api/jobs`, `POST /api/applications`)**:
  - Filterable open positions and live job application modal persisted to `data/submissions.json`.
- **Contact / Tender RFP & Live Submissions Desk (`POST /api/inquiries`, `PATCH /api/inquiries/:id`, `GET /api/submissions`)**:
  - Full RFP form with ticket ID generation and a live Submissions Tracker modal to inspect & update statuses.
- **Global Search (`GET /api/search?q=...`) & Media Digest (`GET /api/news`, `POST /api/newsletter`)**:
  - Keyboard shortcut (`Ctrl+K`) cross-catalog search and working newsletter signup.
