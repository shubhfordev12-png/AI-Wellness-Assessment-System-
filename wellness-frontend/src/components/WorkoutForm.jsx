import React, { useState } from "react";
import { createWorkout } from "../services/api";
import "../styles/Workoutform.css";

export default function WorkoutForm({ onSuccess }) {
  const [workout_type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [calories, setCalories] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createWorkout({
        workout_type,
        duration: Number(duration),
        calories_burned: Number(calories),
      });

      onSuccess();

      if (!workout_type) {
  alert("Select a workout type");
  return;
   }
    } catch (err) {
      console.error(err.response?.data);
      alert("Workout failed ❌");
    }
  };

 return (
  <div className="workout-form">
    <h2>🏋️ Log Workout</h2>

    {/* TYPE SELECT */}
    <div className="type-buttons">
      {["Running", "Cycling", "Gym", "Yoga", "Walking"].map((type) => (
        <button
          key={type}
          type="button"
          className={workout_type === type ? "active" : ""}
          onClick={() => setType(type)}
        >
          {type}
        </button>
      ))}
    </div>

    <form onSubmit={handleSubmit}>
      <input
        type="number"
        placeholder="⏱ Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="🔥 Calories Burned"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
      />

      <button type="submit" className="save-btn">
        Save Workout 💪
      </button>
    </form>
  </div>
);
}