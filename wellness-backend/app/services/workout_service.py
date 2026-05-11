from sqlmodel import Session, select
from app.models.workout import Workout

def create_workout(session: Session, user_id: int, data):
    workout = Workout(user_id=user_id, **data.dict())
    session.add(workout)
    session.commit()
    session.refresh(workout)
    return workout

def get_workouts(session: Session, user_id: int):
    return session.exec(
        select(Workout).where(Workout.user_id == user_id)
    ).all()