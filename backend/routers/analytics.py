"""
Spending analytics endpoints.
- Monthly spending by category
- Spending trends over time
- Quick summary stats
"""

from fastapi import APIRouter

router = APIRouter()


@router.get("/analytics/spending")
async def spending_by_category():
    """Monthly spending breakdown by category."""
    # TODO: Phase 2 — aggregate from Supabase
    return {"spending": []}


@router.get("/analytics/trends")
async def spending_trends():
    """Spending trends over the last 6+ months."""
    # TODO: Phase 2 — time-series aggregation
    return {"trends": []}


@router.get("/analytics/summary")
async def summary_stats():
    """Quick stats: total spend, income, savings rate."""
    # TODO: Phase 2 — compute from Supabase data
    return {
        "total_spend": 0,
        "total_income": 0,
        "savings_rate": 0,
        "transaction_count": 0,
    }
