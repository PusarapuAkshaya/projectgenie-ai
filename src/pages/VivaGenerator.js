import { useState } from "react";
import Navbar from "../components/Navbar";

function VivaGenerator() {
  const [questions, setQuestions] = useState([]);

  const generateViva = () => {
    setQuestions([
      "What is React?",
      "Why did you choose Firebase?",
      "What are the advantages of AI?",
      "Explain your project architecture.",
      "What challenges did you face during development?",
      "What is the role of Node.js in your project?",
      "How can this project be improved in the future?",
    ]);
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
        <h1>🎤 AI Viva Generator</h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "20px",
          }}
        >
          Generate viva questions for your final year project.
        </p>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            maxWidth: "800px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <button
            onClick={generateViva}
            style={{
              width: "100%",
              padding: "14px",
              background: "#7c3aed",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Generate Viva Questions
          </button>

          {questions.length > 0 && (
            <div
              style={{
                marginTop: "25px",
                background: "#f9fafb",
                padding: "20px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
              }}
            >
              <h3>Generated Questions</h3>

              <ul style={{ marginTop: "15px" }}>
                {questions.map((q, index) => (
                  <li
                    key={index}
                    style={{
                      marginBottom: "12px",
                      lineHeight: "1.6",
                    }}
                  >
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default VivaGenerator;