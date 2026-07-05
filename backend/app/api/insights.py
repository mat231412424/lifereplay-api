from fastapi import APIRouter, Query

router = APIRouter()


@router.get("/{date_str}")
async def get_insights(date_str: str, insight_type: str = Query("daily")):
    return {"date": date_str, "insights": []}


@router.get("/latest")
async def get_latest_insights(limit: int = Query(5), category: str = Query(None)):
    return {"insights": []}
