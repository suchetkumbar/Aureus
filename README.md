<p align="center">
  <img src="https://img.shields.io/badge/Aureus-AI%20Finance%20Advisor-blueviolet?style=for-the-badge&logo=sparkles" alt="Aureus Badge" />
</p>

<h1 align="center">🪙 Aureus</h1>

<p align="center">
  <strong>AI-Powered Personal Finance Advisor</strong><br/>
  Categorize transactions with ML · Forecast spending · Get personalized advice via Google Gemini
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_18-TypeScript-61DAFB?style=flat-square&logo=react" />
  <img src="https://img.shields.io/badge/FastAPI-Python-009688?style=flat-square&logo=fastapi" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?style=flat-square&logo=supabase" />
  <img src="https://img.shields.io/badge/Gemini-AI-4285F4?style=flat-square&logo=google" />
  <img src="https://img.shields.io/badge/scikit--learn-ML-F7931E?style=flat-square&logo=scikitlearn" />
</p>

---

## ✨ Overview

**Aureus** is a full-stack personal finance application that combines machine learning and generative AI to help users understand and optimize their spending. Named after the ancient Roman gold coin, Aureus transforms raw transaction data into actionable financial intelligence.

### Key Capabilities

| Feature | Description |
|---------|-------------|
| 🏷️ **Auto-Categorization** | ML classifier (TF-IDF + Naive Bayes) automatically labels transactions |
| 📈 **Expense Forecasting** | Linear regression predicts spending for the next 3 months |
| 🤖 **AI Financial Advisor** | Google Gemini provides context-aware, personalized advice |
| 📊 **Rich Analytics** | Interactive charts — donut, bar, line, and area visualizations |
| 💰 **Budget Tracking** | Set per-category monthly budgets with progress monitoring |
| 🎯 **Savings Goals** | Track progress toward financial goals with deadlines |
| 📤 **CSV Upload** | Bulk-import transactions from bank exports |

---

## 🏗️ Architecture

```
┌─────────────────────┐         ┌─────────────────────────────┐
│                     │  REST   │                             │
│   React Frontend    │◄───────►│     FastAPI Backend         │
│   (TypeScript)      │   API   │                             │
│                     │         │  ┌───────────────────────┐  │
│  • Dashboard        │         │  │   ML Engine            │  │
│  • Transactions     │         │  │  • TF-IDF Categorizer  │  │
│  • Analytics        │         │  │  • Linear Forecaster   │  │
│  • AI Advisor       │         │  └───────────────────────┘  │
│  • Budget & Goals   │         │                             │
│                     │         │  ┌───────────────────────┐  │
└────────┬────────────┘         │  │   Gemini AI            │  │
         │                      │  │  • Financial Advisor    │  │
         │  Auth                │  └───────────────────────┘  │
         │                      │                             │
         ▼                      └──────────────┬──────────────┘
┌─────────────────────┐                        │
│   Supabase          │◄───────────────────────┘
│  • PostgreSQL       │        Supabase Client
│  • Auth (built-in)  │
│  • Row Level Sec.   │
└─────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Vite, TypeScript | SPA with type safety |
| **Routing** | React Router | Client-side navigation |
| **Charts** | Recharts | Interactive data visualizations |
| **Styling** | Vanilla CSS | Dark theme, glassmorphism, gradients |
| **Backend** | Python, FastAPI | REST API with async support |
| **Database** | Supabase (PostgreSQL) | Managed DB with auth & RLS |
| **Auth** | Supabase Auth | Built-in user management |
| **ML** | scikit-learn, pandas | Transaction categorization & forecasting |
| **AI** | Google Gemini API | Natural language financial advice |

---

## 📁 Project Structure

```
Aureus/
├── frontend/                   # React + TypeScript (Vite)
│   ├── src/
│   │   ├── pages/              # Dashboard, Transactions, Analytics, etc.
│   │   ├── components/         # Reusable UI components
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/                    # FastAPI + ML
│   ├── main.py                 # App entry point (CORS, routers)
│   ├── requirements.txt
│   ├── routers/
│   │   ├── transactions.py     # CRUD + CSV upload
│   │   ├── analytics.py        # Spending breakdowns & trends
│   │   ├── forecast.py         # ML-powered predictions
│   │   └── advisor.py          # Gemini AI chat
│   ├── services/
│   │   ├── categorizer.py      # TF-IDF + Naive Bayes
│   │   ├── forecaster.py       # Linear regression
│   │   ├── gemini.py           # Gemini API integration
│   │   └── supabase.py         # DB client
│   ├── models/
│   │   └── schemas.py          # Pydantic models
│   ├── data/
│   │   └── seed.py             # Sample data generator
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   ├── ml/                     # Saved ML models
│   └── .env.example
│
└── memory/                     # Project memory & planning docs
    ├── memory.md
    └── implementation.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.11
- **Supabase** account ([supabase.com](https://supabase.com))
- **Google Gemini** API key ([aistudio.google.com](https://aistudio.google.com))

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/Aureus.git
cd Aureus
```

### 2. Set Up the Database

1. Create a new project in [Supabase](https://supabase.com/dashboard)
2. Open the **SQL Editor** and run the migration:

```bash
# Copy and execute the contents of:
backend/migrations/001_initial_schema.sql
```

This creates the `transactions`, `budgets`, and `goals` tables with Row Level Security.

### 3. Configure Environment Variables

**Backend:**
```bash
cd backend
cp .env.example .env
# Edit .env with your credentials:
#   SUPABASE_URL=https://your-project.supabase.co
#   SUPABASE_SERVICE_KEY=your-service-key
#   GEMINI_API_KEY=your-gemini-key
```

**Frontend:**
```bash
cd frontend
cp .env.example .env
# Edit .env with your credentials:
#   VITE_SUPABASE_URL=https://your-project.supabase.co
#   VITE_SUPABASE_ANON_KEY=your-anon-key
#   VITE_API_URL=http://localhost:8000/api
```

### 4. Start the Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. Visit `http://localhost:8000/docs` for the interactive Swagger UI.

### 5. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/transactions` | List transactions (filterable) |
| `POST` | `/api/transactions` | Add transaction (auto-categorize) |
| `POST` | `/api/transactions/bulk` | Upload CSV of transactions |
| `DELETE` | `/api/transactions/{id}` | Delete a transaction |
| `GET` | `/api/analytics/spending` | Monthly spending by category |
| `GET` | `/api/analytics/trends` | Spending trends over time |
| `GET` | `/api/analytics/summary` | Quick stats (spend, income, savings) |
| `GET` | `/api/forecast` | Next 3 months expense forecast |
| `POST` | `/api/advisor/chat` | AI financial advice via Gemini |

---

## 🧠 ML Models

### Transaction Categorizer
- **Algorithm**: TF-IDF Vectorizer → Multinomial Naive Bayes
- **Input**: Transaction description / merchant name
- **Output**: One of 10 categories:
  `Food & Dining` · `Transportation` · `Shopping` · `Bills & Utilities` · `Entertainment` · `Healthcare` · `Education` · `Travel` · `Groceries` · `Other`

### Expense Forecaster
- **Algorithm**: Linear Regression on monthly aggregates
- **Input**: Historical monthly spending (6+ months)
- **Output**: Predicted spending for the next 3 months

---

## 🎨 Design Philosophy

- **Dark theme** with purple/blue gradient accents
- **Glassmorphism** cards with frosted-glass effects
- **Inter** font family (Google Fonts)
- **Smooth transitions** and micro-animations
- **Responsive** layout with collapsible sidebar
- **Premium feel** — no bare-bones MVPs

---

## 🗺️ Roadmap

- [x] **Phase 1** — Project scaffolding (frontend + backend + DB schema)
- [ ] **Phase 2** — Backend core (APIs, ML models, Gemini, seed data)
- [ ] **Phase 3** — Frontend pages (Dashboard, Transactions, Analytics, Advisor, Budget)
- [ ] **Phase 4** — Integration & polish (wire FE ↔ BE, responsive, error handling)
- [ ] **Phase 5** — Verification (tests, browser validation)

---

## 📄 License

This project is for educational and portfolio purposes.

---

<p align="center">
  Built with 💜 by <strong>Suchet</strong>
</p>
