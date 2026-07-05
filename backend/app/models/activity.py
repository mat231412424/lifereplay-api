import uuid
from datetime import datetime

from sqlalchemy import BigInteger, Boolean, Column, Date, DateTime, Float, Integer, String, JSON
from sqlalchemy.dialects.postgresql import UUID

from app.database import Base


class ScreenTimeSnapshot(Base):
    __tablename__ = "screen_time_snapshots"

    time = Column(DateTime(timezone=True), primary_key=True)
    device_id = Column(UUID(as_uuid=True), nullable=False)
    is_foreground = Column(Boolean, default=False)
    battery_level = Column(Float, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class AppUsageEvent(Base):
    __tablename__ = "app_usage_events"

    id = Column(BigInteger, primary_key=True, autoincrement=True)
    device_id = Column(UUID(as_uuid=True), nullable=False)
    app_name = Column(String(255), nullable=False)
    app_category = Column(String(100), nullable=True)
    bundle_id = Column(String(255), nullable=True)
    duration_seconds = Column(Integer, nullable=False)
    start_time = Column(DateTime(timezone=True), nullable=False)
    end_time = Column(DateTime(timezone=True), nullable=False)
    is_foreground = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class CalendarEvent(Base):
    __tablename__ = "calendar_events"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    external_id = Column(String(512), nullable=True)
    title = Column(String(512), nullable=True)
    calendar_name = Column(String(255), nullable=True)
    start_time = Column(DateTime(timezone=True), nullable=False)
    end_time = Column(DateTime(timezone=True), nullable=False)
    is_all_day = Column(Boolean, default=False)
    location = Column(String(512), nullable=True)
    notes = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class LocationVisit(Base):
    __tablename__ = "location_visits"

    id = Column(BigInteger, primary_key=True, autoincrement=True)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    place_name = Column(String(255), nullable=True)
    place_type = Column(String(50), nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    radius_meters = Column(Float, nullable=True)
    start_time = Column(DateTime(timezone=True), nullable=False)
    end_time = Column(DateTime(timezone=True), nullable=False)
    source = Column(String(20), default="gps")
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class PhotoMetadata(Base):
    __tablename__ = "photo_metadata"

    id = Column(BigInteger, primary_key=True, autoincrement=True)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    local_id = Column(String(512), nullable=True)
    taken_at = Column(DateTime(timezone=True), nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    is_screenshot = Column(Boolean, default=False)
    device_id = Column(UUID(as_uuid=True), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class NotificationMetadata(Base):
    __tablename__ = "notification_metadata"

    id = Column(BigInteger, primary_key=True, autoincrement=True)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    app_name = Column(String(255), nullable=True)
    app_category = Column(String(100), nullable=True)
    received_at = Column(DateTime(timezone=True), nullable=False)
    was_opened = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class ActivityBlock(Base):
    __tablename__ = "activity_blocks"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    device_id = Column(UUID(as_uuid=True), nullable=True)
    date = Column(Date, nullable=False)
    start_time = Column(DateTime(timezone=True), nullable=False)
    end_time = Column(DateTime(timezone=True), nullable=False)
    duration_seconds = Column(Integer, nullable=False)
    activity_type = Column(String(50), nullable=False)
    attention_type = Column(String(30), nullable=False)
    confidence = Column(Float, nullable=False)
    source_apps = Column(JSON, nullable=True)
    source_events = Column(JSON, nullable=True)
    location_id = Column(BigInteger, nullable=True)
    is_manual = Column(Boolean, default=False)
    focus_score = Column(Float, nullable=True)
    energy_estimate = Column(Float, nullable=True)
    interruption_count = Column(Integer, default=0)
    raw_data_hash = Column(String(64), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)


class DailyScore(Base):
    __tablename__ = "daily_scores"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    date = Column(Date, nullable=False)
    productivity = Column(Integer, nullable=False)
    focus = Column(Integer, nullable=False)
    energy = Column(Integer, nullable=False)
    stability = Column(Integer, nullable=False)
    overall_score = Column(Integer, nullable=False)
    mood_estimate = Column(String(50), nullable=True)
    deep_work_hours = Column(Float, nullable=True)
    distraction_hours = Column(Float, nullable=True)
    total_screen_time = Column(Integer, nullable=True)
    total_breaks = Column(Integer, nullable=True)
    avg_focus = Column(Float, nullable=True)
    fragmentation_index = Column(Float, nullable=True)
    score_explanation = Column(String, nullable=True)
    model_version = Column(String(20), nullable=False)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
