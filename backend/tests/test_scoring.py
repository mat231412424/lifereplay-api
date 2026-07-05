from datetime import datetime

import pytest

from app.services.scoring import calculate_daily_score


def test_empty_blocks_returns_zero():
    result = calculate_daily_score("user_1", datetime.now().date(), [])
    assert result["productivity"] == 0
    assert result["focus"] == 0
    assert result["overall_score"] == 0


def test_deep_work_increases_score():
    blocks = [
        {
            "activity_type": "deep_work",
            "attention_type": "focus",
            "duration_seconds": 10800,
            "start_time": "2026-07-04T09:00:00",
            "end_time": "2026-07-04T12:00:00",
        }
    ]
    result = calculate_daily_score("user_1", datetime.now().date(), blocks)
    assert result["productivity"] > 50
    assert result["deep_work_hours"] == 3.0


def test_scores_in_range():
    blocks = [
        {"activity_type": "distraction", "attention_type": "distraction", "duration_seconds": 600},
        {"activity_type": "deep_work", "attention_type": "focus", "duration_seconds": 1800},
    ]
    result = calculate_daily_score("user_1", datetime.now().date(), blocks)
    assert 0 <= result["productivity"] <= 100
    assert 0 <= result["focus"] <= 100
    assert 0 <= result["overall_score"] <= 100
