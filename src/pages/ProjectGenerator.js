import { useState } from "react";
import Navbar from "../components/Navbar";

function ProjectGenerator() {
  const [branch, setBranch] = useState("");
  const [interest, setInterest] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [result, setResult] = useState("");

  const handleGenerate = () => {
    let project = "";

    const interestLower = interest.toLowerCase();

    if (interestLower.includes("ai")) {
      project = `
🚀 Project Title:
AI Smart Attendance System

🏫 Branch:
${branch}

👥 Team Size:
${teamSize}

📖 Abstract:
An AI-powered attendance monitoring system using facial recognition technology.

🛠 Tech Stack:
React.js, Python, OpenCV, Firebase

📦 Modules:
1. Face Detection
2. Attendance Tracking
3. Student Dashboard
4. Reports

🔮 Future Scope:
Smart Classroom Automation

🎤 Viva Questions:
1. What is Artificial Intelligence?
2. How does Face Recognition work?
3. Why OpenCV?
4. What are the advantages of AI Attendance?
`;
    } else if (interestLower.includes("web")) {
      project = `
🚀 Project Title:
Smart Portfolio Builder

🏫 Branch:
${branch}

👥 Team Size:
${teamSize}

📖 Abstract:
A platform that automatically creates professional portfolios for students.

🛠 Tech Stack:
React.js, Node.js, MongoDB

📦 Modules:
1. Authentication
2. Portfolio Builder
3. Resume Upload
4. Portfolio Sharing

🔮 Future Scope:
AI-Based Resume Suggestions

🎤 Viva Questions:
1. What is React?
2. Why Node.js?
3. What is MongoDB?
4. Explain Portfolio Sharing.
`;
    } else if (interestLower.includes("cyber")) {
      project = `
🚀 Project Title:
Cyber Threat Detection System

🏫 Branch:
${branch}

👥 Team Size:
${teamSize}

📖 Abstract:
A platform that detects suspicious activities and cyber threats in real time.

🛠 Tech Stack:
Python, React.js, Firebase

📦 Modules:
1. Threat Monitoring
2. Alert System
3. Dashboard
4. Security Reports

🔮 Future Scope:
AI-Based Threat Prediction

🎤 Viva Questions:
1. What is Cyber Security?
2. Explain Threat Detection.
3. What are common cyber attacks?
4. Why is security important?
`;
    } else if (interestLower.includes("data")) {
      project = `
🚀 Project Title:
Student Performance Predictor

🏫 Branch:
${branch}

👥 Team Size:
${teamSize}

📖 Abstract:
Predicts student academic performance using data analysis.

🛠 Tech Stack:
Python, Machine Learning, React.js

📦 Modules:
1. Data Collection
2. Prediction Engine
3. Analytics Dashboard
4. Reports

🔮 Future Scope:
AI-Based Career Guidance

🎤 Viva Questions:
1. What is Machine Learning?
2. What is Data Analysis?
3. Explain Prediction Models.
4. Why is prediction useful?
`;
    } else {
      project = `
🚀 Project Title:
Student Management System

🏫 Branch:
${branch}

👥 Team Size:
${teamSize}

📖 Abstract:
A complete system to manage students, courses, and academic records.

🛠 Tech Stack:
React.js, Node.js, Firebase

📦 Modules:
1. Authentication
2. Student Records
3. Reports
4. Dashboard

🔮 Future Scope:
AI Integration

🎤 Viva Questions:
1. What is React?
2. Why Firebase?
3. Explain the project architecture.
4. What are the advantages of this system?
`;
    }
const titleMatch = project.match(/Project Title:\s*(.*)/);

const projectTitle = titleMatch
  ? titleMatch[1].trim()
  : "Untitled Project";

const existingProjects =
  JSON.parse(localStorage.getItem("projectHistory")) || [];

if (!existingProjects.includes(projectTitle)) {
  existingProjects.push(projectTitle);
}

localStorage.setItem(
  "projectHistory",
  JSON.stringify(existingProjects)
);
    setResult(project);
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
        <h1>🚀 AI Project Generator</h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "20px",
          }}
        >
          Generate innovative final year project ideas instantly.
        </p>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            maxWidth: "850px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <input
            type="text"
            placeholder="Branch (CSE, IT, ECE...)"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
            }}
          />

          <input
            type="text"
            placeholder="Interest (AI, Web, Cyber Security, Data Science...)"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
            }}
          />

          <input
            type="number"
            placeholder="Team Size"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
            }}
          />

          <button
            onClick={handleGenerate}
            style={{
              width: "100%",
              padding: "14px",
              background: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Generate Project
          </button>

         {result && (
  <>
    <button
      onClick={() => {
        const element = document.createElement("a");

        const file = new Blob([result], {
          type: "text/plain",
        });

        element.href = URL.createObjectURL(file);
        element.download = "Project_Report.txt";

        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
      }}
      style={{
        marginTop: "15px",
        padding: "12px 20px",
        background: "#16a34a",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      📥 Download Project
    </button>

    <div
      style={{
        marginTop: "25px",
        background: "#f9fafb",
        padding: "20px",
        borderRadius: "12px",
        whiteSpace: "pre-wrap",
        lineHeight: "1.8",
        border: "1px solid #e5e7eb",
      }}
    >
      {result}
    </div>
  </>
)}
        </div>
      </div>
    </>
  );
}

export default ProjectGenerator;