from sqlmodel import SQLModel
from app.db.session import engine
from app.models.user import User
from app.models.profile import Profile
from app.models.workout import Workout
from app.models.mental import MentalLog

def create_db():
    SQLModel.metadata.create_all(engine)

print("Database created successfully")
