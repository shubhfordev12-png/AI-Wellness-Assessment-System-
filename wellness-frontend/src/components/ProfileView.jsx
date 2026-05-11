import React from "react";
import "../styles/profileView.css";

export default function ProfileView({ profile, onClose }) {
  if (!profile) return null;

  return (
    <div className="profile-view">

      {/* 🔥 SCROLLABLE CONTENT */}
      <div className="modal-body">
        <h2>👤 Your Profile</h2>

        <div className="profile-item">
          <span>Age:</span>
          <p>{profile.age}</p>
        </div>

        <div className="profile-item">
          <span>Height:</span>
          <p>{profile.height} cm</p>
        </div>

        <div className="profile-item">
          <span>Weight:</span>
          <p>{profile.weight} kg</p>
        </div>

        <div className="profile-item">
          <span>Gender:</span>
          <p>{profile.gender}</p>
        </div>

        <div className="profile-item">
          <span>BMI:</span>
          <p>{profile.bmi}</p>
        </div>
      </div>

      {/* 🔥 FIXED FOOTER */}
      <div className="modal-footer">
        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>

    </div>
  );
}