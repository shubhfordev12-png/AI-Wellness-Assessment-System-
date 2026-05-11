from sqlmodel import Session, select
from app.models.profile import Profile
from app.models.workout import Workout
from app.models.mental import MentalLog

def calculate_bmi(weight, height):
    height_m = height / 100
    return round(weight / (height_m ** 2), 2)

def calculate_wellness_score(bmi, avg_stress, total_calories):
    score = 100

    # BMI factor
    if bmi < 18.5 or bmi > 25:
        score -= 10

    # Stress factor
    if avg_stress >= 8:
        score -= 25
    elif avg_stress >= 5:
        score -= 15

    # Activity factor
    if total_calories < 200:
        score -= 20
    elif total_calories < 500:
        score -= 10

    return max(score, 0)

def get_dashboard(session: Session, user_id: int):

    # Profile
    profile = session.exec(
        select(Profile).where(Profile.user_id == user_id)
    ).first()

    bmi = None
    if profile:
        bmi = calculate_bmi(profile.weight, profile.height)

    # Workouts
    workouts = session.exec(
        select(Workout).where(Workout.user_id == user_id)
    ).all()

    total_calories = sum(w.calories_burned for w in workouts)
    workouts_count = len(workouts)

    # Mental logs
    mental_logs = session.exec(
        select(MentalLog).where(MentalLog.user_id == user_id)
    ).all()

    avg_stress = 0
    if mental_logs:
        avg_stress = sum(m.stress_level for m in mental_logs) / len(mental_logs)

    # Score
    wellness_score = calculate_wellness_score(
        bmi or 22,
        avg_stress,
        total_calories
    )

    # Status
    if wellness_score >= 80:
        status = "Excellent"
    elif wellness_score >= 60:
        status = "Good"
    elif wellness_score >= 40:
        status = "Average"
    else:
        status = "Poor"

    return {
        "bmi": bmi,
        "total_calories_burned": total_calories,
        "avg_stress_level": round(avg_stress, 2),
        "workouts_count": workouts_count,
        "mental_entries": len(mental_logs),
        "wellness_score": wellness_score,
        "status": status
    }