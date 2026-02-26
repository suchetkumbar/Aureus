"""
Database Service.
Manages the connection to the SQLite database.
"""

import os
import aiosqlite
from contextlib import asynccontextmanager

DB_PATH = os.getenv("DATABASE_PATH", "./aureus.db")

# Development/Demo User ID
# Since we dropped Auth, we use a single hardcoded user ID across the app.
DEMO_USER_ID = "00000000-0000-0000-0000-000000000000"


@asynccontextmanager
async def get_db():
    """Get an aiosqlite database connection."""
    db = await aiosqlite.connect(DB_PATH)
    db.row_factory = aiosqlite.Row
    try:
        yield db
    finally:
        await db.close()


async def init_db():
    """Initialize the SQLite schema."""
    async with get_db() as db:
        # Users Table
        await db.execute(
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                email TEXT UNIQUE NOT NULL,
                hashed_password TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        
        # Transactions Table
        await db.execute(
            """
            CREATE TABLE IF NOT EXISTS transactions (
                id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                amount REAL NOT NULL CHECK (amount >= 0),
                description TEXT NOT NULL,
                merchant TEXT,
                category TEXT NOT NULL DEFAULT 'Other',
                date TEXT NOT NULL,
                is_income BOOLEAN NOT NULL DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        await db.execute("CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id)")
        await db.execute("CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date)")
        await db.execute("CREATE INDEX IF NOT EXISTS idx_transactions_category ON transactions(category)")

        # Budgets Table
        await db.execute(
            """
            CREATE TABLE IF NOT EXISTS budgets (
                id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                category TEXT NOT NULL,
                monthly_limit REAL NOT NULL CHECK (monthly_limit > 0),
                month TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(user_id, category, month)
            )
            """
        )
        await db.execute("CREATE INDEX IF NOT EXISTS idx_budgets_user_month ON budgets(user_id, month)")

        # Goals Table
        await db.execute(
            """
            CREATE TABLE IF NOT EXISTS goals (
                id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                name TEXT NOT NULL,
                target_amount REAL NOT NULL CHECK (target_amount > 0),
                current_amount REAL NOT NULL DEFAULT 0 CHECK (current_amount >= 0),
                deadline TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        await db.execute("CREATE INDEX IF NOT EXISTS idx_goals_user_id ON goals(user_id)")
        
        await db.commit()
