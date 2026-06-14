import Navbar from "../components/Navbar";

function Profile() {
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
        <h1>👤 User Profile</h1>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            maxWidth: "700px",
            marginTop: "20px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Akshaya</h2>

          <p><strong>Email:</strong> akshaya@example.com</p>

          <hr />

          <h3>📊 Statistics</h3>

          <p>📁 Projects Generated: 5</p>
          <p>🎤 Viva Questions Generated: 15</p>
          <p>📄 Reports Downloaded: 3</p>
          <p>⭐ Saved Projects: 2</p>
        </div>
      </div>
    </>
  );
}

export default Profile;