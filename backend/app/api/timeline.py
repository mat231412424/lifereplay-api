from datetime import date

from fastapi import APIRouter, Query

router = APIRouter()


@router.get("/{date_str}")
async def get_timeline(date_str: str, include_raw: bool = Query(False)):
    return {
        "date": date_str,
        "blocks": [],
        "summary": {
            "total_focus_hours": 0,
            "total_distraction_hours": 0,
            "transition_count": 0,
            "fragmentation_index": 0,
        },
    }


@router.get("/range")
async def get_timeline_range(from_date: str, to_date: str, granularity: str = "hour"):
    return {"blocks": []}
