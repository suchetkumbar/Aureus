"""
AI Financial Advisor endpoint.
Sends user messages + financial context to Google Gemini
and returns personalized financial advice.
"""

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    conversation_history: list[dict] = []


@router.post("/advisor/chat")
async def chat_with_advisor(request: ChatRequest):
    """Send user message + financial context → Gemini → return advice."""
    # TODO: Phase 2 — integrate Gemini service with financial context
    return {
        "reply": "AI Advisor endpoint ready. Gemini integration coming in Phase 2.",
        "context_used": False,
    }
