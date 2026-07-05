from datetime import datetime

from pydantic import BaseModel


class UserProfile(BaseModel):
    id: str
    email: str | None = None
    full_name: str | None = None
    plan: str = "free"
    created_at: datetime | None = None


class SubscriptionStatus(BaseModel):
    plan: str = "free"
    status: str = "active"
    trial_ends_at: datetime | None = None
    current_period_end: datetime | None = None
    is_canceled: bool = False
