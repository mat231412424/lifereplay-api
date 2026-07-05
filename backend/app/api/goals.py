from fastapi import APIRouter

router = APIRouter()


@router.get("")
async def get_goals():
    return {"goals": []}


@router.post("")
async def create_goal():
    return {"status": "created"}


@router.put("/{goal_id}")
async def update_goal(goal_id: str):
    return {"status": "updated"}


@router.post("/{goal_id}/progress")
async def log_progress(goal_id: str):
    return {"status": "logged"}
