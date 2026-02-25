"""
Pydantic models for the Aureus API.
"""

from pydantic import BaseModel, Field
from datetime import date, datetime
from typing import Optional


# ─── Transactions ────────────────────────────────────────

class TransactionCreate(BaseModel):
    amount: float = Field(..., description="Transaction amount (positive)")
    description: str = Field(..., min_length=1, max_length=500)
    merchant: Optional[str] = None
    date: date
    is_income: bool = False
    category: Optional[str] = None  # Auto-filled by ML if not provided


class TransactionResponse(BaseModel):
    id: str
    user_id: str
    amount: float
    description: str
    merchant: Optional[str]
    category: str
    date: date
    is_income: bool
    created_at: datetime


# ─── Budgets ─────────────────────────────────────────────

class BudgetCreate(BaseModel):
    category: str
    monthly_limit: float = Field(..., gt=0)
    month: str = Field(..., pattern=r"^\d{4}-\d{2}$")  # e.g. "2026-02"


class BudgetResponse(BaseModel):
    id: str
    user_id: str
    category: str
    monthly_limit: float
    month: str
    spent: float = 0  # Computed field


# ─── Goals ───────────────────────────────────────────────

class GoalCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    target_amount: float = Field(..., gt=0)
    current_amount: float = Field(0, ge=0)
    deadline: Optional[date] = None


class GoalResponse(BaseModel):
    id: str
    user_id: str
    name: str
    target_amount: float
    current_amount: float
    deadline: Optional[date]
    progress_pct: float = 0  # Computed field


# ─── Analytics ───────────────────────────────────────────

class SpendingSummary(BaseModel):
    total_spend: float
    total_income: float
    savings_rate: float
    transaction_count: int


class CategorySpending(BaseModel):
    category: str
    amount: float
    percentage: float


class MonthlyTrend(BaseModel):
    month: str
    amount: float


# ─── Forecast ────────────────────────────────────────────

class ForecastPoint(BaseModel):
    month: str
    predicted_amount: float
    confidence_lower: Optional[float] = None
    confidence_upper: Optional[float] = None
