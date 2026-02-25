"""
Aureus — AI-Powered Personal Finance Advisor
FastAPI application entry point.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from routers import transactions, analytics, forecast, advisor

load_dotenv()

app = FastAPI(
    title="Aureus API",
    description="AI-Powered Personal Finance Advisor",
    version="1.0.0",
)

# CORS — allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",   # Vite dev server
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(transactions.router, prefix="/api", tags=["Transactions"])
app.include_router(analytics.router, prefix="/api", tags=["Analytics"])
app.include_router(forecast.router, prefix="/api", tags=["Forecast"])
app.include_router(advisor.router, prefix="/api", tags=["AI Advisor"])


@app.get("/")
async def root():
    return {"name": "Aureus API", "status": "running", "version": "1.0.0"}


@app.on_event("startup")
async def startup_event():
    """Load ML models on startup."""
    # Will be populated in Phase 2
    print("🪙 Aureus API starting up...")
    print("✅ Ready to serve requests.")
