from app.worker import celery_app


@celery_app.task
def generate_daily_insight(user_id: str, date_str: str):
    return {"user_id": user_id, "date": date_str, "status": "generated"}
