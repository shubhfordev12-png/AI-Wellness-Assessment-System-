from pydantic import BaseModel
from typing import Optional
from app.models.mental import MoodEnum

class MentalCreate(BaseModel):
    mood: MoodEnum
    stress_level: int
    notes: Optional[str] = None

class MentalResponse(MentalCreate):
    id: int