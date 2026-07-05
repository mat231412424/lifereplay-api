from fastapi import APIRouter

router = APIRouter()


@router.get("/{date_str}")
async def get_scores(date_str: str):
    return {
        "date": date_str,
        "productivity": 0,
        "focus": 0,
        "energy": 0,
        "stability": 0,
        "overall_score": 0,
    }


@router.get("/range")
async def get_scores_range(from_date: str, to_date: str):
    return {"scores": [], "trend": {}}
