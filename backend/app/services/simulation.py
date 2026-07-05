def simulate_change(history: dict, scenario: dict) -> dict:
    scenario_type = scenario.get("type", "reduce_app")

    if scenario_type == "reduce_app":
        app = scenario.get("parameters", {}).get("app", "unknown")
        reduction = scenario.get("parameters", {}).get("reduction", 0.5)

        avg_daily_minutes = 45
        liberated_minutes = avg_daily_minutes * reduction
        deep_work_gain = liberated_minutes * 0.35

        productivity_gain = deep_work_gain * 0.015
        focus_gain = 5 * reduction * 0.02

        return {
            "predicted_impact": {
                "productivity_gain": f"+{productivity_gain:.0f}%",
                "focus_gain": f"+{focus_gain:.0f}%",
                "time_saved": f"+{liberated_minutes:.0f}min/day",
            },
            "confidence": round(0.5 + (liberated_minutes / 60) * 0.3, 2),
            "narrative": f"Si tu reduis {app} de {int(reduction*100)}%, "
            f"tu pourrais gagner {liberated_minutes:.0f}min par jour.",
        }

    return {
        "predicted_impact": {},
        "confidence": 0.5,
        "narrative": "Simulation non disponible pour ce scenario.",
    }
