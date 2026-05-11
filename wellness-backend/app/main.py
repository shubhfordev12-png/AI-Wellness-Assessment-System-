from fastapi import FastAPI
from app.api.routes import auth
from app.core.config import settings
from app.api.routes import profile
from app.api.routes import workout
from app.api.routes import mental
from app.api.routes import dashboard
from app.api.routes import ai
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Wellness API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["Auth"])
app.include_router(profile.router, prefix="/api/v1/profile", tags=["Profile"])
app.include_router(workout.router, prefix="/api/v1/workouts", tags=["Workouts"])
app.include_router(mental.router, prefix="/api/v1/mental", tags=["Mental Wellness"])
app.include_router(dashboard.router, prefix="/api/v1/dashboard", tags=["Dashboard"])
app.include_router(ai.router, prefix="/api/v1/ai", tags=["AI"])

@app.get("/")
def root():
    return {"message": "Wellness API running"}

@app.get("/test-env")
def test_env():
    return {"db": settings.DATABASE_URL}
