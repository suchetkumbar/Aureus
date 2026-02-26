"""
Budgets and Goals CRUD endpoints.
"""
import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from typing import Optional
from datetime import datetime

from models.schemas import BudgetCreate, BudgetResponse, GoalCreate, GoalResponse
from services.database import get_db
from services.auth import get_current_user

router = APIRouter()


# ─── Budgets ─────────────────────────────────────────────

@router.get("/budgets/{month}")
async def get_budgets(
    month: str,  # Format: YYYY-MM
    current_user: str = Depends(get_current_user)
):
    """List budgets for a specific month and calculate amount spent."""
    
    # Query budgets + join transactions to calculate "spent" amount
    query = """
        SELECT b.id, b.category, b.monthly_limit, b.month,
               COALESCE(SUM(t.amount), 0) as spent
        FROM budgets b
        LEFT JOIN transactions t ON 
            b.user_id = t.user_id 
            AND b.category = t.category 
            AND t.date LIKE ?
            AND t.is_income = 0
        WHERE b.user_id = ? AND b.month = ?
        GROUP BY b.id
    """
    
    async with get_db() as db:
        async with db.execute(query, (f"{month}-%", current_user, month)) as cursor:
            rows = await cursor.fetchall()
            
    return {"budgets": [dict(r) for r in rows]}

@router.post("/budgets")
async def create_budget(
    budget: BudgetCreate,
    current_user: str = Depends(get_current_user)
):
    """Create or update a budget limit."""
    async with get_db() as db:
        # Upsert logic (SQLite ON CONFLICT)
        await db.execute(
            """
            INSERT INTO budgets (id, user_id, category, monthly_limit, month)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(user_id, category, month) 
            DO UPDATE SET monthly_limit = excluded.monthly_limit
            """,
            (str(uuid.uuid4()), current_user, budget.category, budget.monthly_limit, budget.month)
        )
        await db.commit()
        
    return {"message": "Budget saved."}

@router.delete("/budgets/{budget_id}")
async def delete_budget(
    budget_id: str,
    current_user: str = Depends(get_current_user)
):
    """Delete a budget."""
    async with get_db() as db:
        await db.execute("DELETE FROM budgets WHERE id = ? AND user_id = ?", (budget_id, current_user))
        await db.commit()
    return {"message": "Budget deleted"}


# ─── Goals ───────────────────────────────────────────────

@router.get("/goals")
async def get_goals(current_user: str = Depends(get_current_user)):
    """List all savings goals."""
    async with get_db() as db:
        async with db.execute("SELECT * FROM goals WHERE user_id = ? ORDER BY created_at DESC", (current_user,)) as cursor:
            rows = await cursor.fetchall()
            
    goals = []
    for row in rows:
        g = dict(row)
        target = g["target_amount"]
        current = g["current_amount"]
        g["progress_pct"] = round((current / target * 100), 1) if target > 0 else 0
        goals.append(g)
        
    return {"goals": goals}

@router.post("/goals")
async def create_goal(
    goal: GoalCreate,
    current_user: str = Depends(get_current_user)
):
    """Create a new savings goal."""
    goal_id = str(uuid.uuid4())
    deadline = goal.deadline.isoformat() if goal.deadline else None
    
    async with get_db() as db:
        await db.execute(
            """
            INSERT INTO goals (id, user_id, name, target_amount, current_amount, deadline)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (goal_id, current_user, goal.name, goal.target_amount, goal.current_amount, deadline)
        )
        await db.commit()
        
    return {"message": "Goal created"}

@router.delete("/goals/{goal_id}")
async def delete_goal(
    goal_id: str,
    current_user: str = Depends(get_current_user)
):
    """Delete a goal."""
    async with get_db() as db:
        await db.execute("DELETE FROM goals WHERE id = ? AND user_id = ?", (goal_id, current_user))
        await db.commit()
    return {"message": "Goal deleted"}
