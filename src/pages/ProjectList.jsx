import { Link } from "react-router-dom";

export default function ProjectList({ projects, changeStatus }) {
  return (
    <main className="section-pad">
      <div className="container">
        <h1 style={{ marginBottom: "3rem" }}>Projects</h1>

        <div className="project-grid">
          {projects.map((p) => (
            <div key={p.id} className="project-card">
              <div>
                <span className="status-pill">{p.status}</span>
                <h3 style={{ marginTop: "0.5rem" }}>{p.title}</h3>
              </div>

              <div
                style={{
                  marginTop: "2rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Link
                  to={`/project/${p.id}`}
                  style={{ fontWeight: 500, fontSize: "0.9rem" }}
                >
                  View Details
                </Link>
                <button
                  onClick={() => changeStatus(p.id)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--text-secondary)",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                  }}
                >
                  Change Status
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
