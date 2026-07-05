from datetime import datetime

from fastapi import APIRouter, Depends
from pydantic import BaseModel

router = APIRouter()


class SyncRequest(BaseModel):
    device_id: str
    last_sync_at: datetime | None = None
    snapshots: list[dict] = []
    app_usage: list[dict] = []
    notifications: list[dict] = []
    photos: list[dict] = []
    locations: list[dict] = []
    activity_blocks: list[dict] = []


class SyncResponse(BaseModel):
    synced_at: datetime
    conflicts: list[dict] = []
    has_more: bool = False


@router.post("/sync", response_model=SyncResponse)
async def sync(data: SyncRequest):
    return SyncResponse(
        synced_at=datetime.utcnow(),
        conflicts=[],
        has_more=False,
    )
