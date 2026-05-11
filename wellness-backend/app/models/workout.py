from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime

class Workout(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    user_id: int = Field(foreign_key="user.id")

    workout_type: str
    duration: int  # minutes
    calories_burned: float

    date: datetime = Field(default_factory=datetime.utcnow)