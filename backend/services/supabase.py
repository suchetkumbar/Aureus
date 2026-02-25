"""
Supabase Client Service.
Manages the connection to Supabase PostgreSQL and Auth.
"""

import os
from supabase import create_client, Client


def get_supabase_client() -> Client:
    """Create and return a Supabase client instance."""
    url = os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_SERVICE_KEY")

    if not url or not key:
        raise ValueError(
            "SUPABASE_URL and SUPABASE_SERVICE_KEY must be set in environment variables."
        )

    return create_client(url, key)
