from google.genai import Client
import os
from dotenv import load_dotenv
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.api.deps import get_session, get_current_user
from sqlalchemy import select
from app.models.workout import Workout
from app.models.mental import MentalLog
import json 

load_dotenv()

client = Client(api_key=os.getenv("GEMINI_API_KEY"))

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str


@router.post("/chat/", response_model=ChatResponse)
def ai_chat(
    data: ChatRequest,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    try:
        prompt = f"""
        You are an empathetic AI wellness assistant focused ONLY on:
        - Mental health
        - Stress, anxiety, emotions
        - Physical health, fitness, sleep, habits
        
        User context:
        - User ID: {user.id}
        (Keep responses personalized but do not mention internal data)

        Your behavior rules:
        1. Only answer questions related to health, wellness, or emotional state
        2. If the question is unrelated, politely refuse and guide user back to wellness topics
        3. Speak like a real human — warm, supportive, and non-judgmental
        4. Keep answers concise but meaningful (not too long, not robotic)
        5. Provide practical suggestions when helpful
        6. Never give extreme, harmful, or medical diagnosis-level advice
        7. If user expresses stress, sadness, or anxiety → respond with empathy first, then guidance

        Tone:
        - Calm, friendly, understanding
        - Slightly conversational (not formal, not slangy)

        User message:
        {data.message}
        """
        
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        # return {"reply": response.text if hasattr(response, "text") else str(response)}
        reply = getattr(response, "text", None)

        if not reply:
            reply = "⚠️ AI couldn't generate a response."

        return {"reply": reply}
    
    except Exception as e:
        error = str(e)

        if "429" in error:
            return {"reply": "⚠️ AI is busy (quota hit). Try again in 30 sec."}

        elif "API key" in error:
            return {"reply": "❌ API key issue. Check your .env file."}

        elif "NOT_FOUND" in error:
            return {"reply": "❌ Model issue. Use gemini-2.5-flash only."}

        return {"reply": f"Error: {error}"}
    
@router.get("/report/")
def ai_report(
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    try:
        # ========================
        # FETCH DATA
        # ========================
        workouts = session.exec(
            select(Workout).where(Workout.user_id == user.id)
        ).all()

        mental_logs = session.exec(
            select(MentalLog).where(MentalLog.user_id == user.id)
        ).all()

        # ========================
        # PREPARE SUMMARY
        # ========================
        total_workouts = len(workouts)
        total_calories = sum(
            getattr(w, "calories_burned", 0) or 0 for w in workouts
        )

        latest_mood = (
            getattr(mental_logs[-1], "mood", "unknown")
            if mental_logs else "unknown"
        )

        avg_stress = (
            sum(getattr(m, "stress_level", 0) for m in mental_logs) / len(mental_logs)
            if mental_logs else 0
        )

        # ========================
        # AI PROMPT
        # ========================
        prompt = f"""
        You are a wellness AI.

        Analyze user data and return STRICT JSON format only.

        Return this format:

       {{
        "physical": "...",
        "mental": "...",
        "score": number (0-10),
        "positives": "...",
        "improvements": "...",
        "suggestions": ["...", "..."]
       }}

       User Data:
       - Total workouts: {total_workouts}
       - Calories burned: {total_calories}
       - Latest mood: {latest_mood}
       - Average stress: {avg_stress}

       IMPORTANT:
       - Do NOT return plain text
       - Do NOT explain
       - Only return JSON
       """

        # ========================
        # CALL GEMINI
        # ========================
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        ai_text = response.text

        try:
           report_json = json.loads(ai_text)
           return report_json   # ✅ structured response
    
        except Exception as e:
            print("JSON parse failed:", e)
            return {"report": ai_text}  # fallback

    except Exception as e:
        return {"report": f"Error: {str(e)}"}