"""
Expense Forecaster Service.
Aggregates monthly totals per category and fits
linear regression to predict next 3 months.
"""


class ExpenseForecaster:
    """ML-powered expense forecasting."""

    def __init__(self):
        self.model = None

    def forecast(self, monthly_totals: list[dict]) -> list[dict]:
        """
        Given historical monthly totals, predict next 3 months.

        Args:
            monthly_totals: List of {"month": "2026-01", "amount": 1234.56}

        Returns:
            List of predicted monthly amounts for the next 3 months.
        """
        # TODO: Phase 2 — linear regression / exponential smoothing
        return []
