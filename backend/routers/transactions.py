"""
Transaction CRUD endpoints.
- List transactions with filters
- Add transaction (auto-categorize via ML)
- Bulk upload CSV
- Delete transaction
"""

from fastapi import APIRouter, HTTPException, UploadFile, File, Query
from typing import Optional
from datetime import date

router = APIRouter()


@router.get("/transactions")
async def list_transactions(
    category: Optional[str] = Query(None),
    start_date: Optional[date] = Query(None),
    end_date: Optional[date] = Query(None),
    limit: int = Query(50, ge=1, le=500),
    offset: int = Query(0, ge=0),
):
    """List transactions with optional filters."""
    # TODO: Phase 2 — query Supabase with filters
    return {"transactions": [], "total": 0}


@router.post("/transactions")
async def add_transaction():
    """Add a single transaction (auto-categorize via ML)."""
    # TODO: Phase 2 — insert into Supabase, run categorizer
    return {"message": "Transaction endpoint ready", "id": None}


@router.post("/transactions/bulk")
async def bulk_upload(file: UploadFile = File(...)):
    """Upload CSV of transactions → bulk insert + auto-categorize."""
    # TODO: Phase 2 — parse CSV, categorize, bulk insert
    return {"message": "Bulk upload endpoint ready", "count": 0}


@router.delete("/transactions/{transaction_id}")
async def delete_transaction(transaction_id: str):
    """Delete a transaction by ID."""
    # TODO: Phase 2 — delete from Supabase
    return {"message": "Delete endpoint ready", "id": transaction_id}
