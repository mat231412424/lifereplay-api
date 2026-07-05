from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class SimulationRequest(BaseModel):
    scenario: dict


@router.post("")
async def simulate(data: SimulationRequest):
    return {
        "simulation_id": "sim_001",
        "predicted_impact": {
            "productivity_gain": "+15%",
            "focus_gain": "+22%",
            "time_saved": "+45min/day",
        },
        "confidence": 0.78,
        "narrative": "Si tu réduis Instagram de 50%, tu pourrais gagner 45min de focus par jour.",
    }
