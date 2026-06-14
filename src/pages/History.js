import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function History() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const savedProjects =
      JSON.parse(localStorage.getItem("projectHistory")) || [];

    const formattedProjects = savedProjects.map((project, index) => ({
      id: index + 1,
      title: project,
      details: `${project} project generated using ProjectGenie AI.`,
    }));

    setProjects(formattedProjects);
  }, []);

  const deleteProject = (id) => {
    const updatedProjects = projects.filter(
      (project) => project.id !== id
    );

    setProjects(updatedProjects);

    localStorage.setItem(
      "projectHistory",
      JSON.stringify(
        updatedProjects.map((project) => project.title)
      )
    );
  };

  const saveProject = (id) => {
    const project = projects.find(
      (project) => project.id === id
    );

    let favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.includes(project.title)) {
      favorites.push(project.title);

      localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
      );

      alert("Project Saved To Favorites ❤️");
    } else {
      alert("Already In Favorites ⭐");
    }
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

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
        <h1>📚 Project History</h1>

        <input
          type="text"
          placeholder="🔍 Search Project..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "500px",
            padding: "12px",
            marginTop: "20px",
            marginBottom: "25px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
          }}
        >
          {filteredProjects.length === 0 ? (
            <h3>No Projects Found</h3>
          ) : (
            filteredProjects.map((project) => (
              <div
                key={project.id}
                style={{
                  background: "#f9fafb",
                  padding: "15px",
                  marginBottom: "15px",
                  borderRadius: "10px",
                }}
              >
                <h3>{project.title}</h3>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "10px",
                  }}
                >
                  <button
                    onClick={() => setSelectedProject(project)}
                    style={{
                      background: "#4f46e5",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    👁 View
                  </button>

                  <button
                    onClick={() => saveProject(project.id)}
                    style={{
                      background: "#f59e0b",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    ❤️ Save
                  </button>

                  <button
                    onClick={() => deleteProject(project.id)}
                    style={{
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      padding: "8px 15px",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedProject && (
          <div
            style={{
              marginTop: "30px",
              background: "white",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h2>{selectedProject.title}</h2>
            <p>{selectedProject.details}</p>
          </div>
        )}
      </div>
    </>
  );
}

export default History;