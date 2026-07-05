from celery import Celery

from app.config import settings

celery_app = Celery(
    "lifereplay",
    broker=settings.redis_url,
    backend=settings.redis_url,
    include=[
        "app.workers.purge",
        "app.workers.scorer",
        "app.workers.insights",
    ],
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    beat_schedule={
        "purge-old-snapshots": {
            "task": "app.workers.purge.purge_snapshots",
            "schedule": 86400,
        },
        "generate-daily-scores": {
            "task": "app.workers.scorer.generate_all_daily_scores",
            "schedule": 3600,
        },
    },
)
