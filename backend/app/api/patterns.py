from fastapi import APIRouter

router = APIRouter()


@router.get("/active")
async def get_active_patterns():
    return {"patterns": []}


@router.get("/{pattern_id}")
async def get_pattern(pattern_id: str):
    return {"pattern": {}}


@router.post("/{pattern_id}/feedback")
async def feedback_pattern(pattern_id: str):
    return {"status": "ok"}
