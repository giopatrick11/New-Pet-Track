import { useParams, Link } from "react-router-dom";

export default function ProjectDetail({ projects }) {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project)
    return (
      <main className="section-pad">
        <div className="container" style={{ textAlign: "center" }}>
          <h2>Project not found.</h2>
          <Link to="/projects" className="btn-secondary">
            Back to List
          </Link>
        </div>
      </main>
    );

  return (
    <main className="section-pad">
      <div className="container">
        <Link
          to="/projects"
          className="btn-secondary"
          style={{ paddingLeft: 0, marginBottom: "1rem" }}
        >
          &larr; Back to List
        </Link>

        <div className="glass-panel">
          <span className="status-pill">{project.status}</span>
          <h1 style={{ marginTop: "1rem" }}>{project.title}</h1>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.1rem",
              lineHeight: "1.6",
              maxWidth: "600px",
            }}
          >
            This is the detailed view for {project.title}. It represents a
            specific module within the Pet Track ecosystem.
          </p>
        </div>
      </div>
    </main>
  );
}
