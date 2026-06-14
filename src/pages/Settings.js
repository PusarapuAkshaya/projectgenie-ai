import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Settings() {
  const [username, setUsername] = useState("Akshaya");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedMode =
      JSON.parse(localStorage.getItem("darkMode")) || false;

    setDarkMode(savedMode);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;

    setDarkMode(newMode);

    localStorage.setItem(
      "darkMode",
      JSON.stringify(newMode)
    );
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: darkMode ? "#111827" : "#f3f4f6",
          color: darkMode ? "white" : "black",
          padding: "40px",
        }}
      >
        <h1>⚙️ Settings</h1>

        <div
          style={{
            background: darkMode ? "#1f2937" : "white",
            padding: "25px",
            borderRadius: "12px",
            maxWidth: "700px",
            marginTop: "20px",
          }}
        >
          <h3>👤 Username</h3>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />

          <h3 style={{ marginTop: "25px" }}>🌙 Dark Mode</h3>

          <button
            onClick={toggleDarkMode}
            style={{
              padding: "10px 20px",
              background: darkMode ? "#16a34a" : "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {darkMode ? "Disable Dark Mode" : "Enable Dark Mode"}
          </button>

          <div style={{ marginTop: "25px" }}>
            <h3>🔔 Notifications</h3>
            <p>Notifications Enabled</p>
          </div>

          <div style={{ marginTop: "25px" }}>
            <h3>📧 Email Preferences</h3>
            <p>Email Updates Enabled</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Settings;