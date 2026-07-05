from uuid import UUID
from datetime import date


def calculate_daily_score(user_id: UUID, day: date, blocks: list[dict]) -> dict:
    weights = {
        "productivity": {
            "deep_work_hours": 0.35,
            "shallow_work_hours": 0.10,
            "meeting_hours": 0.05,
            "break_quality": 0.10,
            "goal_alignment": 0.20,
            "consistency": 0.20,
        },
        "focus": {
            "avg_session_length": 0.30,
            "interruption_frequency": 0.25,
            "app_switches": 0.15,
            "notification_bursts": 0.15,
            "recovery_time": 0.15,
        },
        "energy": {
            "activity_pace": 0.25,
            "break_pattern": 0.20,
            "screen_time_variance": 0.15,
            "time_of_day_distribution": 0.20,
            "transition_smoothness": 0.20,
        },
        "stability": {
            "routine_adherence": 0.30,
            "unexpected_switches": 0.25,
            "day_structure": 0.25,
            "emotional_consistency": 0.20,
        },
    }

    if not blocks:
        return {
            "productivity": 0,
            "focus": 0,
            "energy": 0,
            "stability": 0,
            "overall_score": 0,
        }

    total_deep_work = sum(
        b.get("duration_seconds", 0) for b in blocks if b.get("activity_type") == "deep_work"
    )
    total_distractions = sum(
        b.get("duration_seconds", 0) for b in blocks if b.get("attention_type") == "distraction"
    )
    total_switches = len(blocks) - 1
    total_seconds = sum(b.get("duration_seconds", 0) for b in blocks)

    deep_work_hours = total_deep_work / 3600
    distraction_hours = total_distractions / 3600
    fragmentation = min(1.0, total_switches / max(1, len(blocks)))

    productivity_score = min(100, (deep_work_hours / 6) * 100)
    focus_score = min(100, max(0, 100 - (distraction_hours / total_seconds * 3600 * 10)))
    energy_score = min(100, max(0, 100 - (fragmentation * 50)))
    stability_score = min(100, max(0, 100 - (fragmentation * 60)))

    overall = (
        productivity_score * 0.35
        + focus_score * 0.30
        + energy_score * 0.20
        + stability_score * 0.15
    )

    return {
        "productivity": round(productivity_score),
        "focus": round(focus_score),
        "energy": round(energy_score),
        "stability": round(stability_score),
        "overall_score": round(overall),
        "deep_work_hours": round(deep_work_hours, 1),
        "distraction_hours": round(distraction_hours, 1),
        "fragmentation_index": round(fragmentation, 2),
        "model_version": "v1.0",
    }
