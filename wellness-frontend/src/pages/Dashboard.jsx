import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "../styles/dashboard.css";
import {
  getProfile,
  getWorkouts,
  getMentalLogs,
  createWorkout,
  createMentalLog,
} from "../services/api";
import Modal from "../components/Modal";
import WorkoutForm from "../components/WorkoutForm";
import MentalForm from "../components/MentalForm";
import AIChat from "../components/AIChat";
import ProfileView from "../components/ProfileView";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [workouts, setWorkouts] = useState([]);
  const [mental, setMental] = useState([]);
  const [showWorkoutModal, setShowWorkoutModal] = useState(false);
  const [showWorkoutLogs, setShowWorkoutLogs] = useState(false);
  const [showMentalModal, setShowMentalModal] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [sortType, setSortType] = useState("latest");
  const [filterType, setFilterType] = useState("all");
  const [aiReport, setAiReport] = useState(null);
  const [loadingReport, setLoadingReport] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  // ========================
  // FETCH DATA
  // ========================
  const fetchData = async () => {
    try {
      const profileRes = await getProfile();
      const workoutRes = await getWorkouts();
      const mentalRes = await getMentalLogs();

      setProfile(profileRes.data);
      setWorkouts(workoutRes.data);
      setMental(mentalRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  // ========================
  // HANDLE WORKOUT (FIXED)
  // ========================
  const handleWorkout = async () => {
    try {
      await createWorkout({
        workout_type: "Running",
        duration: 30,
        calories_burned: 200,
      });

      alert("Workout Logged ✅");
      fetchData(); // refresh dashboard
    } catch (err) {
      console.error("Workout Error:", err);
      alert("Workout Failed ❌");
    }
  };

  // ========================
  // HANDLE MENTAL (FIXED)
  // ========================
  const handleMental = async () => {
    try {
      await createMentalLog({
        mood: "happy",
        stress_level: 3,
        notes: "Feeling good",
      });

      alert("Mood Logged ✅");
      fetchData(); // refresh dashboard
    } catch (err) {
      console.error("Mental Error:", err);
      alert("Mental Log Failed ❌");
    }
  };

  const fetchAIReport = async () => {
  try {
    setLoadingReport(true);

    const res = await fetch("http://127.0.0.1:8000/api/v1/ai/report/", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await res.json();

    let parsed = data;

    // 🧠 FIX: handle string JSON from AI
    if (data.report && typeof data.report === "string") {
      try {
        const cleaned = data.report
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        parsed = JSON.parse(cleaned);
      } catch (e) {
        console.log("Parse failed, using raw text");
      }
    }

    setAiReport(parsed);

  } catch (err) {
    console.error(err);
  } finally {
    setLoadingReport(false);
  }
};

  // ========================
  // DERIVED DATA
  // ========================
  const totalWorkouts = workouts?.length || 0;
  const totalCalories = workouts?.reduce(
  (sum, w) => sum + (w.calories_burned || 0),
  0
  );

  const latestMood =
    mental?.length > 0 ? mental[mental.length - 1].mood : "N/A";

  const latestStress =
    mental?.length > 0
      ? mental[mental.length - 1].stress_level
      : "N/A";
  
  /* 🔥 ADD THESE BELOW */
  const latestNote =
    mental?.length > 0 ? mental[mental.length - 1].notes : "";

  const latestSuggestion =
    mental?.length > 0 ? mental[mental.length - 1].suggestion : "";

// ========================
// FILTER + SORT LOGIC
// ========================
const now = new Date();

const filteredWorkouts = workouts.filter((w) => {
  const workoutDate = new Date(w.date);

  if (filterType === "today") {
    return workoutDate.toDateString() === now.toDateString();
  }

  if (filterType === "yesterday") {
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);

  return workoutDate.toDateString() === yesterday.toDateString();
  }

  if (filterType === "week") {
    const diff = (now - workoutDate) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  }

  if (filterType === "month") {
    const diff = (now - workoutDate) / (1000 * 60 * 60 * 24);
    return diff <= 30;
  }

  return true; // all
});

const finalWorkouts = [...filteredWorkouts].sort((a, b) => {
  if (sortType === "latest") {
    return new Date(b.date) - new Date(a.date);
  } else {
    return new Date(a.date) - new Date(b.date);
  }
});
  // ========================
  // UI
  // ========================
  return (
    <div className="dashboard">
      {/* TOP BAR */}
      <div className="topbar">
        <h2>AI Wellness Assessment System</h2>

        <div className="top-right">
          <button className="analyze-btn" onClick={fetchAIReport}>
            🧠 Analyze
          </button>

          <div
           className="profile"
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            {profile?.email?.[0]?.toUpperCase() || "U"}
          </div>

          {showProfileMenu && (
            <div className="profile-menu">
              <button onClick={() => {
                setShowProfileModal(true);
                setShowProfileMenu(false);
              }}>
               View Profile
              </button>

              <button onClick={() => {
               localStorage.removeItem("token");
               window.location.href = "/";
             }}>
              Logout
              </button>
          </div>
          )}
        </div>
      </div>

      {/* CARDS */}
      <motion.div
       className="cards"
       initial={{ opacity: 0, y: 30 }}
       animate={{ opacity: 1, y: 0 }}
       transition={{ duration: 0.5 }}
      >

        {/* PHYSICAL */}
        <motion.div
          className="card physical"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >

          <h3>Physical Health</h3>
          <p>Track workouts, BMI, calories</p>

        <div className="btn-group">
          <button onClick={() => setShowWorkoutModal(true)}>
            Log Workout
          </button>

          <button onClick={() => setShowWorkoutLogs(true)}>
          View All Logs
          </button>
        </div>

          <div className="summary">
            <p>🏋️‍♀️Workouts: {totalWorkouts}</p>
            <p>🔥Calories Burned: {totalCalories} cal</p>
            <p>BMI: {profile?.bmi || "N/A"}</p>
          </div>
        </motion.div>

        {/* MENTAL */}
        <motion.div
         className="card mental"
         whileHover={{ scale: 1.03 }}
         whileTap={{ scale: 0.98 }}>

          <h3>Mental Health</h3>
          <p>Track mood, stress</p>

          <button onClick={() => setShowMentalModal(true)}>
            Track Mood
          </button>

          <div className="summary">
            <p>Mood: {latestMood}</p>
            <p>Stress: {latestStress}</p>
          </div>
            
          {/* NOTES */}
          {latestNote && (
            <div className="note-box">
             📝 {latestNote}
           </div>
           )}

          {/* AI SUGGESTION */}
          {latestSuggestion && (
            <div className="ai-box">
             🤖 {latestSuggestion}
            </div>
          )}

        </motion.div>

        {/* AI REPORT */}
{aiReport && (
  <motion.div
    className="card ai-report"
    whileHover={{ scale: 1.03 }}
  >
    <h3>🧠 AI Wellness Report</h3>

    {loadingReport ? (
      <p>Analyzing...</p>
    ) : aiReport.physical ? (
      <>
        <p><strong>🏋️ Physical:</strong> {aiReport.physical}</p>
        <p><strong>🧘 Mental:</strong> {aiReport.mental}</p>

        <p><strong>⭐ Score:</strong> {aiReport.score}/10</p>

        <p><strong>✅ Positives:</strong> {aiReport.positives}</p>
        <p><strong>⚠️ Improvements:</strong> {aiReport.improvements}</p>

        <ul>
          {aiReport.suggestions?.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </>
    ) : (
      <p>{aiReport.report}</p>
    )}
  </motion.div>
)}

        {/* GOALS
        <motion.div
         className="card goals"
         whileHover={{ scale: 1.03 }}>

          <h3>Daily Goals</h3>

          <div className="goal">
            <p>💧 Water</p>
            <span>100%</span>
          </div>

          <div className="goal">
            <p>🚶 Steps</p>
            <span>{profile?.steps || 0}</span>
          </div>

          <div className="goal">
            <p>😴 Sleep</p>
            <span>{profile?.sleep || "N/A"}</span>
          </div>
        </motion.div> */}
    </motion.div>

      {/* AI BUTTON */}
      <button className="ai-btn" onClick={() => setShowAI(true)}>
          🤖 AI Assistant
      </button>
      
       {/* ================= MODALS (ADD HERE) ================= */}

      {showAI && <AIChat onClose={() => setShowAI(false)} />}

      {showWorkoutModal && (
        <Modal onClose={() => setShowWorkoutModal(false)}>
          <WorkoutForm
            onSuccess={() => {
              setShowWorkoutModal(false);
              fetchData();
            }}
          />
        </Modal>
      )}

      {/* Workout Logs */}

      {showWorkoutLogs && (
        <Modal onClose={() => setShowWorkoutLogs(false)}>
         <div>
           <h2>Workout Logs</h2>
           
           <div className="filter-bar">
              <select onChange={(e) => setFilterType(e.target.value)}>
               <option value="all">All</option>
               <option value="yesterday">Yesterday</option>
               <option value="today">Today</option>
               <option value="week">Last 7 Days</option>
               <option value="month">Last 30 Days</option>
              </select>

                    <select onChange={(e) => setSortType(e.target.value)}>
                      <option value="latest">Latest</option>
                      <option value="oldest">Oldest</option>
                    </select>
            </div>
      {workouts.length === 0 ? (
        <p>No workouts yet</p>
      ) : (
        finalWorkouts.map((w) => (
            <div key={w.id} className="workout-item">
              <p><strong>{w.workout_type}</strong></p>
              <p>Duration: {w.duration} mins</p>
              <p>Calories: {w.calories_burned} kcal</p>
              <p>Date: {new Date(w.date).toLocaleString()}</p>
              <hr />
            </div>
          ))
      )}
    </div>
  </Modal>
)}

      {showMentalModal && (
        <Modal onClose={() => setShowMentalModal(false)}>
          <MentalForm
            onSubmit={async (data) => {
        try {
          await createMentalLog(data);
          alert("Mood Logged ✅");
          setShowMentalModal(false);
          fetchData();
        } catch (err) {
          console.error(err);
          alert("Failed ❌");
        }
      }}
      onClose={() => setShowMentalModal(false)}
    />
  </Modal>
)}
      {showProfileModal && (
        <Modal onClose={() => setShowProfileModal(false)}>
          <ProfileView
            profile={profile}
            onClose={() => setShowProfileModal(false)}
          />
        </Modal>
      )}
      
    </div>
  );
}

