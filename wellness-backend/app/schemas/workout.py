from pydantic import BaseModel

class WorkoutCreate(BaseModel):
    workout_type: str
    duration: int
    calories_burned: float

class WorkoutResponse(WorkoutCreate):
    id: int