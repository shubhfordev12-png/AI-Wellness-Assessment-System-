from fastapi import APIRouter, Depends
from sqlmodel import Session

from app.db.session import get_session
from app.api.deps import get_current_user
from app.schemas.mental import MentalCreate
from app.services.mental_service import create_mental_log, get_mental_logs

router = APIRouter()

@router.post("/")
def add_mental_log(
    data: MentalCreate,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    return create_mental_log(session, user.id, data)

@router.get("/")
def get_user_mental_logs(
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    return get_mental_logs(session, user.id)

