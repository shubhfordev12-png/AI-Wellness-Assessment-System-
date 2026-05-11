from sqlmodel import Session, select
from app.models.mental import MentalLog
from datetime import datetime, date
from fastapi import HTTPException

def create_mental_log(session: Session, user_id: int, data):

    today = date.today()

    existing_log = session.exec(
        select(MentalLog).where(
            MentalLog.user_id == user_id,
            MentalLog.date >= datetime(today.year, today.month, today.day)
        )
    ).first()

    if existing_log:
        raise HTTPException(
            status_code=400,
            detail="You have already logged your mental status today"
        )

    log = MentalLog(user_id=user_id, **data.model_dump())
    session.add(log)
    session.commit()
    session.refresh(log)

    suggestion = generate_suggestion(log.mood, log.stress_level)

    return {
    "id": log.id,
    "mood": log.mood,
    "stress_level": log.stress_level,
    "notes": log.notes,
    "suggestion": suggestion
     }

def generate_suggestion(mood, stress_level):
    if stress_level >= 8:
        return "High stress detected. Try meditation, deep breathing, or take a break."

    if mood == "sad":
        return "Consider talking to a friend or engaging in activities you enjoy."

    if mood == "anxious":
        return "Try grounding techniques or short mindfulness exercises."

    if mood == "happy":
        return "Great! Maintain your routine and keep doing what works."

    return "Stay consistent with your mental wellness habits."

def get_mental_logs(session: Session, user_id: int):
    logs = session.exec(
        select(MentalLog).where(MentalLog.user_id == user_id)
    ).all()

    result = []
    for log in logs:
        result.append({
            "id": log.id,
            "mood": log.mood,
            "stress_level": log.stress_level,
            "notes": log.notes,
            "suggestion": generate_suggestion(log.mood, log.stress_level)
        })

    return result