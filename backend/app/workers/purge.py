from datetime import datetime, timedelta

from app.worker import celery_app


@celery_app.task
def purge_snapshots():
    cutoff = datetime.utcnow() - timedelta(days=90)
    return {"purged_before": str(cutoff), "status": "ok"}


@celery_app.task
def purge_notifications():
    cutoff = datetime.utcnow() - timedelta(days=14)
    return {"purged_before": str(cutoff), "status": "ok"}


@celery_app.task
def archive_activity_blocks():
    cutoff = datetime.utcnow() - timedelta(days=365)
    return {"archived_before": str(cutoff), "status": "ok"}
