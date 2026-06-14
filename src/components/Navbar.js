import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "#111827",
        color: "white",
      }}
    >
      <h2>🚀 ProjectGenie AI</h2>

      <div
        style={{
          display: "flex",
          gap: "18px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>
          Dashboard
        </Link>

        <Link to="/generator" style={{ color: "white", textDecoration: "none" }}>
          Projects
        </Link>

        <Link to="/viva" style={{ color: "white", textDecoration: "none" }}>
          Viva
        </Link>

        <Link to="/reports" style={{ color: "white", textDecoration: "none" }}>
          Reports
        </Link>

        <Link to="/history" style={{ color: "white", textDecoration: "none" }}>
          History
        </Link>

        <Link
          to="/notifications"
          style={{ color: "white", textDecoration: "none" }}
        >
          Notifications
        </Link>

        <Link
          to="/analytics"
          style={{ color: "white", textDecoration: "none" }}
        >
          Analytics
        </Link>

        <Link
          to="/favorites"
          style={{ color: "white", textDecoration: "none" }}
        >
          Favorites
        </Link>

        <Link
          to="/profile"
          style={{ color: "white", textDecoration: "none" }}
        >
          Profile
        </Link>

        <Link
          to="/settings"
          style={{ color: "white", textDecoration: "none" }}
        >
          Settings
        </Link>
        <Link
  to="/feedback"
  style={{ color: "white", textDecoration: "none" }}
>
  Feedback
</Link>

        <Link
          to="/"
          style={{
            color: "#f87171",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Logout
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;