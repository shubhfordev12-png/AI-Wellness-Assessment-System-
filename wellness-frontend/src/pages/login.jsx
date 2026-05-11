import React, { useState } from "react";
import API from "../services/api";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const formData = new URLSearchParams();
      formData.append("username", email); // backend expects username
      formData.append("password", password);

      const res = await API.post("/auth/login", formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      localStorage.setItem("token", res.data.access_token);
      const profileRes = await getProfile();
      const profile = profileRes.data;

      console.log("PROFILE:", profile);

// 🔥 FIX: check for "message"
      if (profile.message === "No profile found") {
        navigate("/profile-setup");
      } else {
        navigate("/dashboard");
      }

  } catch (err) {
    // 🔥 IF API FAILS (404 etc)
    if (err.response && err.response.status === 404) {
      navigate("/profile-setup");
    } else {
      alert("Login Failed ❌");
    }
  }
};

  const handleSignup = async () => {
  try {
    const res = await API.post("/auth/signup", {
      email: email,
      password: password,
    });

    alert("Signup Successful ✅ Now login");
  } catch (err) {
    console.log(err);
    alert("Signup Failed ❌");
  }
};

  return (
    <div className="login-container">

      {/* LEFT PANEL */}
      <div className="left-panel">
        <img src="/logo.png" style={{ width: '200px' }} alt="logo" className="logo" />
        <h1>AI WELLNESS ASSESSMENT SYSTEM</h1>
        <p>Track • Improve • Balance Your Health</p>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <h2>Welcome Back!!!</h2>
        <p>Enter your email and password</p>
        

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Log In
        </button>

        <button className="google-btn">
          Continue with Google
        </button>

        <p className="signup">
          Don't have an account?{" "}
           <span onClick={() => navigate("/signup")}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}