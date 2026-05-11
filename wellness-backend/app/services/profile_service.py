from sqlmodel import Session, select
from app.models.profile import Profile

def calculate_bmi(weight, height):
    height_m = height / 100
    return round(weight / (height_m ** 2), 2)

def create_or_update_profile(session: Session, user_id: int, data):
    profile = session.exec(
        select(Profile).where(Profile.user_id == user_id)
    ).first()

    if profile:
        profile.age = data.age
        profile.height = data.height
        profile.weight = data.weight
        profile.gender = data.gender
    else:
        profile = Profile(user_id=user_id, **data.model_dump())
        session.add(profile)

    session.commit()
    session.refresh(profile)

    return profile

def get_profile(session: Session, user_id: int):
    return session.exec(
        select(Profile).where(Profile.user_id == user_id)
    ).first()