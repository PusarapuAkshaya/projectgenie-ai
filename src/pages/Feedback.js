import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Feedback() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const savedFeedbacks =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    setFeedbacks(savedFeedbacks);
  }, []);

  const handleSubmit = () => {
    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    const newFeedback = {
      name,
      email,
      message,
    };

    const updatedFeedbacks = [...feedbacks, newFeedback];

    setFeedbacks(updatedFeedbacks);

    localStorage.setItem(
      "feedbacks",
      JSON.stringify(updatedFeedbacks)
    );

    alert("Feedback Submitted Successfully ✅");

    setName("");
    setEmail("");
    setMessage("");
  };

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
        <h1>📝 Feedback</h1>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            maxWidth: "700px",
          }}
        >
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
            }}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
            }}
          />

          <textarea
            placeholder="Enter Feedback"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="5"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
            }}
          />

          <button
            onClick={handleSubmit}
            style={{
              background: "#4f46e5",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Submit Feedback
          </button>
        </div>

        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            maxWidth: "700px",
          }}
        >
          <h2>📋 Submitted Feedback</h2>

          {feedbacks.length === 0 ? (
            <p>No Feedback Yet</p>
          ) : (
            feedbacks.map((feedback, index) => (
              <div
                key={index}
                style={{
                  marginTop: "15px",
                  padding: "15px",
                  background: "#f9fafb",
                  borderRadius: "8px",
                }}
              >
                <h4>{feedback.name}</h4>
                <p>{feedback.email}</p>
                <p>{feedback.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Feedback;