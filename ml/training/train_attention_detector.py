"""
Train the Attention Detector model (Random Forest).
Outputs a focus score 0-100.

Usage: python train_attention_detector.py
"""
import os
import random
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

FEATURES = [
    "app_category",
    "session_duration",
    "switches_last_5min",
    "notifications_last_5min",
    "time_since_last_break",
    "is_deep_work_app",
    "hour_weight",
    "calendar_conflict",
]


def generate_data(n_samples=30000):
    data = []
    for _ in range(n_samples):
        session_dur = random.randint(10, 7200)
        switches = random.randint(0, 10)
        notifs = random.randint(0, 8)
        deep_work = 1 if session_dur > 1800 and switches < 3 else 0
        hour = random.randint(0, 23)
        hour_weight = 1.0 - abs(hour - 10) / 13

        score = (
            min(session_dur / 3600, 1) * 30
            - (switches / 10) * 20
            - (notifs / 8) * 15
            + deep_work * 20
            + hour_weight * 15
        )
        score = max(0, min(100, score + random.gauss(0, 10)))

        focus_class = 2 if score >= 70 else 1 if score >= 30 else 0

        data.append({
            "app_category": random.randint(0, 10),
            "session_duration": session_dur,
            "switches_last_5min": switches,
            "notifications_last_5min": notifs,
            "time_since_last_break": random.randint(60, 3600),
            "is_deep_work_app": deep_work,
            "hour_weight": round(hour_weight, 2),
            "calendar_conflict": 1 if random.random() > 0.8 else 0,
            "focus_class": focus_class,
        })

    return pd.DataFrame(data)


def train():
    print("Generating attention data...")
    df = generate_data(30000)

    X = df[FEATURES]
    y = df["focus_class"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    print(f"Training: {len(X_train)}, Test: {len(X_test)}")

    model = RandomForestClassifier(
        n_estimators=50,
        max_depth=6,
        min_samples_leaf=10,
        n_jobs=-1,
        random_state=42,
    )
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    os.makedirs("output", exist_ok=True)
    import joblib
    joblib.dump(model, "output/attention_detector_v1.joblib")
    print("Model saved to output/attention_detector_v1.joblib")

    return model


if __name__ == "__main__":
    train()
