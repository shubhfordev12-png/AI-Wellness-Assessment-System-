import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/v1",
});

// 🔐 Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// AUTH
export const loginUser = (data) =>
  API.post("/auth/login", data, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

export const signupUser = (data) =>
  API.post("/auth/signup", data);

// PROFILE
export const getProfile = () => API.get("/profile/");
export const createProfile = (data) => {
  return API.post("/profile/", data);
};


// WORKOUT (IMPORTANT FIX)
export const getWorkouts = () => API.get("/workouts/");
export const createWorkout = (data) => API.post("/workouts/", data);

// MENTAL (IMPORTANT FIX)
export const getMentalLogs = () => API.get("/mental/");
export const createMentalLog = (data) => API.post("/mental/", data);

// AI
export const sendAIMessage = (data) => {
  return API.post("/ai/chat/", data);
};

export default API;