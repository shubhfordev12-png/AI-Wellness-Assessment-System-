from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime, timezone
from enum import Enum

class MoodEnum(str, Enum):
    happy = "happy"
    sad = "sad"
    stressed = "stressed"
    anxious = "anxious"
    neutral = "neutral"

class MentalLog(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    user_id: int = Field(foreign_key="user.id")

    mood: MoodEnum
    stress_level: int
    notes: Optional[str] = None

    date: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))