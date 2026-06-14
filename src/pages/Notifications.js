import { useState } from "react";
import Navbar from "../components/Navbar";

function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      message: "✅ Project Generated Successfully",
      read: false,
    },
    {
      id: 2,
      message: "🎤 Viva Questions Generated",
      read: false,
    },
    {
      id: 3,
      message: "📄 Report Downloaded",
      read: false,
    },
    {
      id: 4,
      message: "⭐ Project Saved to Favorites",
      read: false,
    },
  ]);

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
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
        <h1>🔔 Notifications</h1>

        {notifications.map((item) => (
          <div
            key={item.id}
            style={{
              background: item.read ? "#e5e7eb" : "white",
              padding: "20px",
              marginTop: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <p>{item.message}</p>

            {!item.read && (
              <button
                onClick={() => markAsRead(item.id)}
                style={{
                  background: "#4f46e5",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Mark as Read
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default Notifications;