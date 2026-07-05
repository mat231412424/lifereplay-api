"""
Train the Activity Classifier model (XGBoost).
Exports to CoreML (iOS) and TFLite (Android).

Usage: python train_activity_classifier.py
"""
import os
import random
from datetime import datetime, timedelta

import numpy as np
import pandas as pd
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

FEATURES = [
    "hour_of_day",
    "day_of_week",
    "is_weekend",
    "app_category",
    "session_duration",
    "time_since_last_switch",
    "notification_count",
    "is_work_hours",
    "consecutive_sessions",
    "battery_level",
    "screen_on_duration",
    "transition_probability",
]

TARGET_CLASSES = [
    "deep_work", "shallow_work", "meeting", "social",
    "entertainment", "commute", "break", "meal", "sleep",
    "idle", "distraction", "exercise", "other",
]


def generate_synthetic_data(n_samples: int = 50000) -> pd.DataFrame:
    data = []
    now = datetime.now()

    for _ in range(n_samples):
        hour = random.randint(6, 23)
        day = random.randint(0, 6)
        is_weekend = 1 if day >= 5 else 0

        if hour < 7:
            label = "sleep"
        elif 7 <= hour < 8:
            label = "break" if not is_weekend else "sleep"
        elif 8 <= hour < 9:
            label = "commute" if not is_weekend else "break"
        elif 9 <= hour < 12:
            label = "deep_work" if not is_weekend and random.random() > 0.3 else "shallow_work"
        elif 12 <= hour < 13:
            label = "meal"
        elif 13 <= hour < 14:
            label = "distraction" if random.random() > 0.5 else "shallow_work"
        elif 14 <= hour < 17:
            label = random.choice(["meeting", "deep_work", "shallow_work"])
        elif 17 <= hour < 18:
            label = "break"
        elif 18 <= hour < 20:
            label = "social" if not is_weekend else "entertainment"
        elif 20 <= hour < 23:
            label = "entertainment"
        else:
            label = "sleep"

        if is_weekend:
            label = random.choice(["entertainment", "social", "break", "exercise"])

        session_duration = random.randint(60, 7200)
        time_since_switch = random.randint(5, 600)
        notification_count = random.poisson(3) if label == "distraction" else random.poisson(1)

        data.append({
            "hour_of_day": hour,
            "day_of_week": day,
            "is_weekend": is_weekend,
            "app_category": random.randint(0, 10),
            "session_duration": session_duration,
            "time_since_last_switch": time_since_switch,
            "notification_count": min(notification_count, 20),
            "is_work_hours": 1 if 9 <= hour <= 18 else 0,
            "consecutive_sessions": random.randint(1, 5),
            "battery_level": random.uniform(0.2, 1.0),
            "screen_on_duration": random.randint(60, 14400),
            "transition_probability": random.random(),
            "activity_type": label,
        })

    return pd.DataFrame(data)


def train():
    print("Generating synthetic data...")
    df = generate_synthetic_data(50000)

    X = df[FEATURES]
    y = df["activity_type"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print(f"Training set: {len(X_train)} samples")
    print(f"Test set: {len(X_test)} samples")

    model = xgb.XGBClassifier(
        n_estimators=100,
        max_depth=6,
        learning_rate=0.1,
        objective="multi:softprob",
        eval_metric="mlogloss",
        tree_method="hist",
        random_state=42,
    )

    model.fit(
        X_train, y_train,
        eval_set=[(X_test, y_test)],
        verbose=True,
    )

    y_pred = model.predict(X_test)
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    os.makedirs("output", exist_ok=True)
    model.save_model("output/activity_classifier_v1.json")
    print("Model saved to output/activity_classifier_v1.json")

    return model


if __name__ == "__main__":
    train()
