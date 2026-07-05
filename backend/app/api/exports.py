from fastapi import APIRouter, Query

router = APIRouter()


@router.post("")
async def export_data(format: str = Query("json")):
    return {"job_id": "exp_001", "status": "processing"}


@router.get("/{job_id}")
async def download_export(job_id: str):
    return {"status": "ready", "url": "https://..."}
