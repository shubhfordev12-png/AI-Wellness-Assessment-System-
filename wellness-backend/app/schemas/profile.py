from pydantic import BaseModel

class ProfileCreate(BaseModel):
    age: int
    height: float
    weight: float
    gender: str

class ProfileResponse(ProfileCreate):
    bmi: float