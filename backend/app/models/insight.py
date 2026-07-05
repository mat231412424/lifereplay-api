import uuid
from datetime import datetime

from sqlalchemy import Boolean, Column, Date, DateTime, Float, Integer, String, JSON
from sqlalchemy.dialects.postgresql import UUID

from app.database import Base


class Insight(Base):
    __tablename__ = "insights"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    date = Column(Date, nullable=False)
    insight_type = Column(String(50), nullable=False)
    category = Column(String(50), nullable=False)
    title = Column(String(255), nullable=False)
    body = Column(String, nullable=False)
    tone = Column(String(20), default="neutral")
    is_actionable = Column(Boolean, default=False)
    action_label = Column(String(255), nullable=True)
    confidence = Column(Float, nullable=True)
    source_data = Column(JSON, nullable=True)
    metadata = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class Pattern(Base):
    __tablename__ = "patterns"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    pattern_type = Column(String(50), nullable=False)
    title = Column(String(255), nullable=True)
    description = Column(String, nullable=True)
    confidence = Column(Float, nullable=False)
    frequency = Column(String(20), nullable=True)
    typical_start = Column(String, nullable=True)
    typical_end = Column(String, nullable=True)
    days_of_week = Column(JSON, nullable=True)
    occurrences = Column(Integer, nullable=True)
    avg_duration = Column(Integer, nullable=True)
    impact_score = Column(Float, nullable=True)
    is_active = Column(Boolean, default=True)
    first_detected = Column(Date, nullable=True)
    last_observed = Column(Date, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)


class UserGoal(Base):
    __tablename__ = "user_goals"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    goal_type = Column(String(50), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(String, nullable=True)
    target_value = Column(Float, nullable=True)
    current_value = Column(Float, nullable=True)
    unit = Column(String(50), nullable=True)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=True)
    is_active = Column(Boolean, default=True)
    status = Column(String(20), default="active")
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)


class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    recommendation_type = Column(String(50), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(String, nullable=False)
    expected_impact = Column(String(100), nullable=True)
    confidence = Column(Float, nullable=True)
    is_applied = Column(Boolean, default=False)
    applied_at = Column(DateTime(timezone=True), nullable=True)
    feedback = Column(String(20), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), nullable=False)
    scenario = Column(JSON, nullable=False)
    results = Column(JSON, nullable=False)
    confidence = Column(Float, nullable=False)
    model_version = Column(String(20), nullable=False)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
