import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [projectCount, setProjectCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [recentProjects, setRecentProjects] = useState([]);

  useEffect(() => {
    const projects =
      JSON.parse(localStorage.getItem("projectHistory")) || [];

    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setProjectCount(projects.length);
    setFavoriteCount(favorites.length);

    setRecentProjects(projects.slice(-5).reverse());
  }, []);

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#f3f4f6",
          padding: "40px",
        }}
      >
        <h1>Welcome Akshaya 👋</h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "30px",
          }}
        >
          Manage your projects, viva questions and reports from one place.
        </p>

        <div
          style={{
            display: "flex",
            gap: "25px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              background: "#4f46e5",
              color: "white",
              padding: "25px",
              borderRadius: "15px",
              width: "250px",
            }}
          >
            <h3>📁 Projects</h3>
            <h2>{projectCount}</h2>
            <p>Generated Projects</p>
          </div>

          <div
            style={{
              background: "#7c3aed",
              color: "white",
              padding: "25px",
              borderRadius: "15px",
              width: "250px",
            }}
          >
            <h3>🎤 Viva Questions</h3>
            <h2>{projectCount * 5}</h2>
            <p>Generated Questions</p>
          </div>

          <div
            style={{
              background: "#16a34a",
              color: "white",
              padding: "25px",
              borderRadius: "15px",
              width: "250px",
            }}
          >
            <h3>📄 Reports</h3>
            <h2>1</h2>
            <p>Downloaded Reports</p>
          </div>

          <div
            style={{
              background: "#f59e0b",
              color: "white",
              padding: "25px",
              borderRadius: "15px",
              width: "250px",
            }}
          >
            <h3>⭐ Saved Projects</h3>
            <h2>{favoriteCount}</h2>
            <p>Favorite Projects</p>
          </div>
        </div>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <Link to="/generator">
            <button
              style={{
                padding: "14px 30px",
                background: "#4f46e5",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              🚀 Generate Project
            </button>
          </Link>

          <Link to="/viva">
            <button
              style={{
                padding: "14px 30px",
                background: "#7c3aed",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              🎤 Viva Generator
            </button>
          </Link>

          <Link to="/reports">
            <button
              style={{
                padding: "14px 30px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              📄 Reports
            </button>
          </Link>

          <Link to="/history">
            <button
              style={{
                padding: "14px 30px",
                background: "#f59e0b",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              📚 Project History
            </button>
          </Link>
        </div>

        <div
          style={{
            marginTop: "40px",
            background: "white",
            padding: "25px",
            borderRadius: "15px",
          }}
        >
          <h2>📚 Recent Projects</h2>

          {recentProjects.length === 0 ? (
            <p>No Projects Generated Yet</p>
          ) : (
            <ul
              style={{
                marginTop: "15px",
                lineHeight: "2",
                fontSize: "16px",
              }}
            >
              {recentProjects.map((project, index) => (
                <li key={index}>{project}</li>
              ))}
            </ul>
          )}
        </div>

        <div
          style={{
            marginTop: "40px",
            background: "white",
            padding: "25px",
            borderRadius: "15px",
          }}
        >
          <h2>⚡ Recent Activity</h2>

          <div
            style={{
              marginTop: "15px",
              lineHeight: "2.2",
              fontSize: "16px",
            }}
          >
            <p>🚀 Project Generated Successfully</p>
            <p>⭐ Favorite Project Saved</p>
            <p>📝 Feedback Submitted</p>
            <p>📄 Report Downloaded</p>
            <p>🎤 Viva Questions Generated</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;