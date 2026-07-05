from app.worker import celery_app


@celery_app.task
def generate_all_daily_scores():
    return {"status": "pending", "task": "generate_all_daily_scores"}


@celery_app.task
def generate_user_daily_score(user_id: str, date_str: str):
    return {"user_id": user_id, "date": date_str, "status": "ok"}
