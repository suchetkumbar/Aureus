"""
Transaction Categorizer Service.
TF-IDF vectorizer + Naive Bayes classifier
trained on merchant/description text.
"""

# Categories used by the classifier
CATEGORIES = [
    "Food & Dining",
    "Transportation",
    "Shopping",
    "Bills & Utilities",
    "Entertainment",
    "Healthcare",
    "Education",
    "Travel",
    "Groceries",
    "Other",
]


class TransactionCategorizer:
    """ML-powered transaction categorizer."""

    def __init__(self):
        self.vectorizer = None
        self.classifier = None
        self.is_trained = False

    def train(self, descriptions: list[str], categories: list[str]):
        """Train the categorizer on labeled data."""
        # TODO: Phase 2 — TF-IDF + MultinomialNB training
        pass

    def predict(self, description: str) -> str:
        """Predict the category for a transaction description."""
        # TODO: Phase 2 — vectorize + classify
        return "Other"

    def save_model(self, path: str = "ml/category_model.pkl"):
        """Save trained model to disk."""
        # TODO: Phase 2
        pass

    def load_model(self, path: str = "ml/category_model.pkl"):
        """Load pre-trained model from disk."""
        # TODO: Phase 2
        pass
