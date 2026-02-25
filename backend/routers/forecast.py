"""
Expense forecasting endpoint.
Uses linear regression on historical monthly aggregates
to predict the next 3 months of spending.
"""

from fastapi import APIRouter

router = APIRouter()


@router.get("/forecast")
async def get_forecast():
    """Predict next 3 months of expenses using ML."""
    # TODO: Phase 2 — run forecaster service
    return {"forecast": [], "model": "linear_regression"}
