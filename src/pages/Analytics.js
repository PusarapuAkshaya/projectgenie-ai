import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function Analytics() {
  const [projectCount, setProjectCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [feedbackCount, setFeedbackCount] = useState(0);

  useEffect(() => {
    const projects =
      JSON.parse(localStorage.getItem("projectHistory")) || [];

    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const feedbacks =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    setProjectCount(projects.length);
    setFavoriteCount(favorites.length);
    setFeedbackCount(feedbacks.length);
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
        <h1>📊 Analytics Dashboard</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              background: "#4f46e5",
              color: "white",
              padding: "25px",
              borderRadius: "12px",
              width: "250px",
            }}
          >
            <h2>{projectCount}</h2>
            <p>Projects Generated</p>
          </div>

          <div
            style={{
              background: "#7c3aed",
              color: "white",
              padding: "25px",
              borderRadius: "12px",
              width: "250px",
            }}
          >
            <h2>{projectCount * 5}</h2>
            <p>Viva Questions Generated</p>
          </div>

          <div
            style={{
              background: "#16a34a",
              color: "white",
              padding: "25px",
              borderRadius: "12px",
              width: "250px",
            }}
          >
            <h2>1</h2>
            <p>Reports Downloaded</p>
          </div>

          <div
            style={{
              background: "#ea580c",
              color: "white",
              padding: "25px",
              borderRadius: "12px",
              width: "250px",
            }}
          >
            <h2>{favoriteCount}</h2>
            <p>Saved Projects</p>
          </div>

          <div
            style={{
              background: "#dc2626",
              color: "white",
              padding: "25px",
              borderRadius: "12px",
              width: "250px",
            }}
          >
            <h2>{feedbackCount}</h2>
            <p>Feedback Submitted</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Analytics;