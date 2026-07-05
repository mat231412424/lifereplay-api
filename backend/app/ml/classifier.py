import os
from typing import Optional

import numpy as np

MODEL_PATH = os.getenv("MODEL_PATH", "ml/training/output/activity_classifier_v1.json")

ACTIVITY_CLASSES = [
    "deep_work", "shallow_work", "meeting", "social",
    "entertainment", "commute", "break", "meal", "sleep",
    "idle", "distraction", "exercise", "other",
]


class ActivityClassifier:
    def __init__(self):
        self._model: Optional[object] = None

    def load(self) -> None:
        try:
            import xgboost as xgb
            self._model = xgb.XGBClassifier()
            self._model.load_model(MODEL_PATH)
        except Exception:
            self._model = None

    @property
    def is_loaded(self) -> bool:
        return self._model is not None

    def predict(self, features: dict) -> tuple[str, float]:
        if self._model is not None:
            try:
                arr = np.array([[features[k] for k in sorted(features)]])
                probs = self._model.predict_proba(arr)[0]
                idx = int(np.argmax(probs))
                return ACTIVITY_CLASSES[idx], float(probs[idx])
            except Exception:
                pass
        return self._fallback(features)

    @staticmethod
    def _fallback(features: dict) -> tuple[str, float]:
        hour = features.get("hour_of_day", 12)
        is_weekend = features.get("is_weekend", 0)
        duration = features.get("session_duration", 300)

        if hour < 7:
            return "sleep", 0.7
        if hour < 9:
            return "break" if is_weekend else "commute", 0.6
        if duration > 1800 and hour < 12:
            return "deep_work", 0.65
        if 12 <= hour < 14:
            return "meal", 0.7
        if 14 <= hour < 17:
            return "meeting", 0.55
        if hour >= 20:
            return "entertainment", 0.6
        return "other", 0.5
