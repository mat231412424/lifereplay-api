"""
Generateur de donnees synthetiques pour le developpement.
Usage: python -m seeds.generator --users=50 --days=30
"""
import random
from datetime import datetime, timedelta

ACTIVITY_PATTERNS = {
    "knowledge_worker": {
        "deep_work": {"start": 8, "end": 11, "prob": 0.7},
        "meeting": {"start": 11, "end": 12, "prob": 0.5},
        "lunch": {"start": 12, "end": 13, "prob": 0.9},
        "shallow_work": {"start": 13, "end": 15, "prob": 0.6},
        "distraction": {"start": 15, "end": 16, "prob": 0.4},
        "deep_work_2": {"start": 16, "end": 18, "prob": 0.3},
    },
    "student": {
        "deep_work": {"start": 9, "end": 12, "prob": 0.6},
        "lunch": {"start": 12, "end": 13, "prob": 0.9},
        "distraction": {"start": 13, "end": 14, "prob": 0.6},
        "shallow_work": {"start": 14, "end": 17, "prob": 0.5},
        "social": {"start": 17, "end": 19, "prob": 0.7},
    },
    "creative": {
        "deep_work": {"start": 10, "end": 13, "prob": 0.6},
        "lunch": {"start": 13, "end": 14, "prob": 0.8},
        "meeting": {"start": 14, "end": 15, "prob": 0.4},
        "deep_work_2": {"start": 15, "end": 18, "prob": 0.5},
        "social": {"start": 18, "end": 20, "prob": 0.5},
    },
}

APPS_BY_CATEGORY = {
    "deep_work": [("vscode", "productivity"), ("xcode", "productivity"), ("figma", "design")],
    "meeting": [("zoom", "business"), ("slack", "communication"), ("teams", "business")],
    "distraction": [("instagram", "social"), ("tiktok", "entertainment"), ("twitter", "social")],
    "shallow_work": [("chrome", "productivity"), ("mail", "productivity"), ("notion", "productivity")],
    "social": [("whatsapp", "communication"), ("messages", "communication"), ("discord", "social")],
    "entertainment": [("youtube", "entertainment"), ("spotify", "music"), ("netflix", "entertainment")],
}


def generate_day(user_id: str, date: datetime, profile: str = "knowledge_worker") -> list[dict]:
    pattern = ACTIVITY_PATTERNS.get(profile, ACTIVITY_PATTERNS["knowledge_worker"])
    blocks = []
    current_time = date.replace(hour=6, minute=0)
    end_of_day = date.replace(hour=23, minute=0)

    while current_time < end_of_day:
        hour = current_time.hour
        best_activity = "break"
        best_prob = 0

        for activity, spec in pattern.items():
            if spec["start"] <= hour < spec["end"]:
                if spec["prob"] > best_prob:
                    best_activity = activity
                    best_prob = spec["prob"]

        if random.random() > best_prob:
            best_activity = "break"

        duration = random.randint(15, 90)
        apps = APPS_BY_CATEGORY.get(best_activity, [("unknown", "other")])
        app_name, app_cat = random.choice(apps)

        attention_type = "focus" if best_activity == "deep_work" else "distraction" if best_activity == "distraction" else "pause"

        blocks.append({
            "activity_type": best_activity,
            "attention_type": attention_type,
            "start_time": current_time.isoformat(),
            "end_time": (current_time + timedelta(minutes=duration)).isoformat(),
            "duration_seconds": duration * 60,
            "source_apps": [app_name],
            "focus_score": random.randint(40, 95),
            "confidence": random.uniform(0.7, 0.95),
        })

        current_time += timedelta(minutes=duration)

    return blocks


def generate_user_profile() -> str:
    return random.choice(list(ACTIVITY_PATTERNS.keys()))


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("--users", type=int, default=50)
    parser.add_argument("--days", type=int, default=30)
    args = parser.parse_args()

    print(f"Generating data for {args.users} users over {args.days} days...")
    for u in range(args.users):
        user_id = f"user_{u:04d}"
        profile = generate_user_profile()
        for d in range(args.days):
            date = datetime(2026, 7, 1) - timedelta(days=d)
            blocks = generate_day(user_id, date, profile)
            print(f"  {user_id} - {date.date()} - {len(blocks)} blocks ({profile})")
    print("Done!")
