import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(savedFavorites);
  }, []);

  const removeFavorite = (project) => {
    const updatedFavorites = favorites.filter(
      (item) => item !== project
    );

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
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
        <h1>⭐ Favorite Projects</h1>

        <div
          style={{
            background: "white",
            padding: "25px",
            marginTop: "20px",
            borderRadius: "12px",
          }}
        >
          {favorites.length === 0 ? (
            <h3>No Favorite Projects Yet</h3>
          ) : (
            favorites.map((project, index) => (
              <div
                key={index}
                style={{
                  padding: "15px",
                  marginBottom: "15px",
                  background: "#f9fafb",
                  borderRadius: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>⭐ {project}</span>

                <button
                  onClick={() => removeFavorite(project)}
                  style={{
                    background: "#dc2626",
                    color: "white",
                    border: "none",
                    padding: "8px 15px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Favorites;