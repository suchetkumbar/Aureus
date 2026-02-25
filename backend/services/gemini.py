"""
Google Gemini AI Service.
Handles communication with the Gemini API
for personalized financial advice.
"""

import os


SYSTEM_PROMPT = """You are Aureus, an AI-powered personal finance advisor. 
You provide clear, actionable, and personalized financial advice based on the user's 
actual spending data, budgets, and goals. 

Guidelines:
- Be concise but thorough
- Use specific numbers from the user's data when available
- Suggest concrete actions, not vague advice
- Be encouraging but honest about spending habits
- Never provide specific investment advice or guarantee returns
- Format responses with markdown for readability
"""


class GeminiAdvisor:
    """Gemini-powered financial advisor."""

    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        self.model = None

    async def get_advice(
        self,
        user_message: str,
        financial_context: dict,
        conversation_history: list[dict] | None = None,
    ) -> str:
        """
        Send user message + financial context to Gemini.

        Args:
            user_message: The user's question
            financial_context: Dict with spending summary, budgets, goals
            conversation_history: Previous chat messages

        Returns:
            AI-generated financial advice as a string.
        """
        # TODO: Phase 2 — build prompt with context, call Gemini
        return "Gemini integration will be implemented in Phase 2."
