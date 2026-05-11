from fastapi import APIRouter, Depends
from sqlmodel import Session

from app.db.session import get_session
from app.api.deps import get_current_user
from app.schemas.workout import WorkoutCreate
from app.services.workout_service import create_workout, get_workouts

router = APIRouter()

@router.post("/")
def add_workout(
    data: WorkoutCreate,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    return create_workout(session, user.id, data)

@router.get("/")
def get_user_workouts(
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    return get_workouts(session, user.id)