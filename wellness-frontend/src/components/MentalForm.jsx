// // import React, { useState } from "react";
// // import { createMentalLog } from "../services/api";

// // export default function MentalForm({ onSuccess }) {
// //   const [mood, setMood] = useState("happy");
// //   const [stress, setStress] = useState("");
// //   const [notes, setNotes] = useState("");
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       await createMentalLog({
// //         mood,
// //         stress_level: Number(stress),
// //         notes, 
// //       });

// //       onSuccess();
// //     } catch (err) {
// //       console.error(err.response?.data);
// //       alert("Mental log failed ❌");
// //     }
// //   };

// //   return (
// //     <form onSubmit={handleSubmit}>
// //       <h3>Track Mood</h3>

// //       <select value={mood} onChange={(e) => setMood(e.target.value)}>
// //         <option value="happy">😊 Happy</option>
// //         <option value="sad">😢 Sad</option>
// //         <option value="stressed">😐 Stressed</option>
// //         <option value="anxious">😐 Anxious</option>
// //         <option value="neutral">😐 Neutral</option>
// //       </select>

// //       <input
// //         type="number"
// //         placeholder="Stress Level (1-10)"
// //         value={stress}
// //         onChange={(e) => setStress(e.target.value)}
// //         required
// //       />

// //       <button type="submit">Save</button>
// //     </form>
// //   );
// // }


// import React, { useState } from "react";
// import { createMentalLog } from "../services/api";

// export default function MentalForm({ onSuccess }) {
//   const [mood, setMood] = useState("");
//   const [stress, setStress] = useState("");
//   const [notes, setNotes] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await createMentalLog({
//         mood,
//         stress_level: Number(stress),
//         notes, // ✅ IMPORTANT
//       });

//       alert("Mood Logged ✅");
//       onSuccess();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.detail || "Error");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h3>Track Mood</h3>

//       <select value={mood} onChange={(e) => setMood(e.target.value)} required>
//         <option value="">Select Mood</option>
//         <option value="happy">😊 Happy</option>
//         <option value="sad">😢 Sad</option>
        // <option value="stressed">😫 Stressed</option>
        // <option value="anxious">😰 Anxious</option>
        // <option value="neutral">😐 Neutral</option>
//       </select>

//       {/* <input
//         type="number"
//         placeholder="Stress Level (1-10)"
//         value={stress}
//         onChange={(e) => setStress(e.target.value)}
//         min="1"
//         max="10"
//         required
//       /> */}

//       <div className="stress-container">
//   <p>Select Stress Level</p>

//   <div className="stress-selector">
//     {[1,2,3,4,5,6,7,8,9,10].map((level) => (
//       <button
//         key={level}
//         type="button"
//         className={stress == level ? "active" : ""}
//         onClick={() => setStress(level)}
//       >
//         {level}
//       </button>
//     ))}
//   </div>
// </div>

//       {/* NOTES FIELD */}
//       <textarea
//         placeholder="Write your feelings..."
//         value={notes}
//         onChange={(e) => setNotes(e.target.value)}
//       />

//       <button type="submit">Save</button>
//     </form>
//   );
// }



// import React, { useState } from "react";
// import "../styles/modal.css";

// export default function MentalForm({ onSubmit, onClose }) {
//   const [mood, setMood] = useState("");
//   const [stress, setStress] = useState(3);
//   const [notes, setNotes] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (!onSubmit) {
//     alert("Submit function missing ❌");
//     return;
//   }

//     onSubmit({
//       mood,
//       stress_level: stress,
//       notes,
//     });

//     onClose();
//   };

//   return (
//     <div className="mental-form">
//       <h2>Mental Check-in</h2>

//       {/* MOOD */}
//       <label>Mood</label>
//       <select value={mood} onChange={(e) => setMood(e.target.value)}>
//         <option value="">Select Mood</option>
//         <option value="happy">😊 Happy</option>
//         <option value="neutral">😐 Neutral</option>
//         <option value="sad">😔 Sad</option>
//         <option value="anxious">😰 Anxious</option>
//         <option value="stressed">😫 Stressed</option>
//       </select>

//       {/* STRESS */}
//       <label>Stress Level</label>
//       <div className="stress-grid">
//         {[1,2,3,4,5,6,7,8,9,10].map((lvl) => (
//           <button
//             key={lvl}
//             type="button"
//             className={stress === lvl ? "active" : ""}
//             onClick={() => setStress(lvl)}
//           >
//             {lvl}
//           </button>
//         ))}
//       </div>

//       {/* NOTES */}
//       <label>Notes</label>
//       <textarea
//         placeholder="Write how you're feeling..."
//         value={notes}
//         onChange={(e) => setNotes(e.target.value)}
//       />

//       {/* BUTTON */}
//       <button className="save-btn" onClick={handleSubmit}>
//         Save Entry
//       </button>
//     </div>
//   );
// }

import React, { useState } from "react";
import "../styles/Mentalform.css";

const moods = [
  { label: "happy", emoji: "😊" },
  { label: "neutral", emoji: "😐" },
  { label: "sad", emoji: "😔" },
  { label: "anxious", emoji: "😰" },
  { label: "stressed", emoji: "😫" },
];

export default function MentalForm({ onSubmit, onClose }) {
  const [mood, setMood] = useState("");
  const [stress, setStress] = useState(5);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!mood) return alert("Select mood first");

    try {
      setLoading(true);

      await onSubmit({
        mood,
        stress_level: stress,
        notes,
      });

      setLoading(false);
      onClose();
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="mental-form">
      <h2>🧠 Mental Check-in</h2>

      {/* MOOD SELECT */}
      <div className="mood-container">
        {moods.map((m) => (
          <div
            key={m.label}
            className={`mood-card ${mood === m.label ? "active" : ""}`}
            onClick={() => setMood(m.label)}
          >
            <span>{m.emoji}</span>
            <p>{m.label}</p>
          </div>
        ))}
      </div>

      {/* STRESS SLIDER */}
      <div className="stress-section">
        <label>Stress Level: {stress}</label>
        <input
          type="range"
          min="1"
          max="10"
          value={stress}
          onChange={(e) => setStress(e.target.value)}
        />
      </div>

      {/* NOTES */}
      <textarea
        placeholder="Write how you're feeling..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      {/* SAVE BUTTON */}
      <button className="save-btn" onClick={handleSubmit}>
        {loading ? "Saving..." : "Save Entry"}
      </button>
    </div>
  );
}