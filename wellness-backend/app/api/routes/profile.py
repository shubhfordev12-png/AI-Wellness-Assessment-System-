from fastapi import APIRouter, Depends
from sqlmodel import Session
from app.db.session import get_session
from app.api.deps import get_current_user
from app.schemas.profile import ProfileCreate
from app.services.profile_service import create_or_update_profile, get_profile, calculate_bmi

router = APIRouter()

@router.post("/")
def create_profile(
    data: ProfileCreate,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    profile = create_or_update_profile(session, user.id, data)
    bmi = calculate_bmi(profile.weight, profile.height)

    return {**profile.dict(), "bmi": bmi}

@router.get("/")
def read_profile(
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    profile = get_profile(session, user.id)
    if not profile:
        return {"message": "No profile found"}

    bmi = calculate_bmi(profile.weight, profile.height)
    return {
    "id": profile.id,
    "age": profile.age,
    "height": profile.height,
    "weight": profile.weight,
    "gender": profile.gender,
    "bmi": bmi
}