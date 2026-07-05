from app.services.simulation import simulate_change


def test_reduce_app_returns_impact():
    history = {}
    scenario = {"type": "reduce_app", "parameters": {"app": "instagram", "reduction": 0.5}}
    result = simulate_change(history, scenario)

    assert "predicted_impact" in result
    assert result["confidence"] > 0
    assert "narrative" in result


def test_unknown_scenario_returns_empty():
    result = simulate_change({}, {"type": "unknown"})
    assert result["confidence"] == 0.5
