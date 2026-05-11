from fastapi import APIRouter, Depends
from sqlmodel import Session

from app.db.session import get_session
from app.api.deps import get_current_user
from app.services.dashboard_service import get_dashboard

router = APIRouter()

@router.get("/")
def dashboard(
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    return get_dashboard(session, user.id)