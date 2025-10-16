import React, { useState } from "react";

function AttendanceTracker() {
  const students = ["Alice", "Bob", "Charlie", "David", "Eva"];
  const [attendance, setAttendance] = useState({});
  const [presentCount, setPresentCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleCheckboxChange = (name) => {
    setAttendance((prev) => {
      const updated = { ...prev, [name]: !prev[name] };
      const count = Object.values(updated).filter(Boolean).length;
      setPresentCount(count);
      return updated;
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #cce0ff, #e6e6ff)",
        fontFamily: "Poppins, sans-serif",
        margin: 0,
        padding: 0,
      }}
    >
      <div
        style={{
          width: "400px",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 6px 15px rgba(0, 0, 0, 0.2)",
          backgroundColor: "#fff",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#4a4aff", marginBottom: "20px" }}>
          🎓 Attendance Tracker
        </h2>

        {!submitted ? (
          <>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {students.map((name) => (
                <li
                  key={name}
                  style={{
                    margin: "8px 0",
                    textAlign: "left",
                    background: "#f9f9ff",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                  }}
                >
                  <label>
                    <input
                      type="checkbox"
                      checked={attendance[name] || false}
                      onChange={() => handleCheckboxChange(name)}
                      style={{ marginRight: "8px" }}
                    />
                    {name}
                  </label>
                </li>
              ))}
            </ul>

            <h3 style={{ color: "#333", marginTop: "10px" }}>
              Total Present: {presentCount}
            </h3>

            <button
              onClick={handleSubmit}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                backgroundColor: "#4a4aff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Submit Attendance
            </button>
          </>
        ) : (
          <div>
            <h3 style={{ color: "green" }}>✅ Attendance Submitted!</h3>
            <p>
              {presentCount} out of {students.length} students are present today.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setAttendance({});
                setPresentCount(0);
              }}
              style={{
                marginTop: "10px",
                padding: "8px 16px",
                backgroundColor: "#ff5c5c",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AttendanceTracker;
