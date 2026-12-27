# Smart Expense Tracker

![Smart Expense Tracker Preview](./assets/preview.svg)

> **FinTech & Analytics (MINOR PROJECT 08)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Manual budgeting spreadsheets get abandoned quickly because categorization and monthly burn-rate tracking are tedious.

## Solution

Provides a live CRUD expense ledger backed by keyword auto-categorization, category totals, daily burn-rate projection, and budget threshold warnings.

## Key Features

- Add/delete transactions with automatic category detection
- Category breakdown bars & monthly total KPIs
- Projected end-of-month burn-rate forecaster
- Configurable budget limit with overspend alerts
- Persistent JSON-ready state structure

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **REST API**
- **Rule Classifier**
- **SVG Analytics**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/smart-expense-tracker.git
cd smart-expense-tracker
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4108** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4108` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
