import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #4f46e5, #7c3aed)",
          color: "white",
          textAlign: "center",
          paddingTop: "100px",
        }}
      >
        <h1 style={{ fontSize: "60px" }}>ProjectGenie AI</h1>

        <h2>Intelligent Academic Project Planning Assistant</h2>

        <p
          style={{
            fontSize: "20px",
            marginTop: "20px",
          }}
        >
          Generate Unique Final Year Project Ideas Using Artificial Intelligence
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            marginTop: "30px",
            padding: "15px 35px",
            fontSize: "18px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            background: "white",
            color: "#4f46e5",
            fontWeight: "bold",
          }}
        >
          Get Started
        </button>
      </div>
    </>
  );
}

export default Home;