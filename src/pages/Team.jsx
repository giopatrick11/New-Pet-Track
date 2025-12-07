import { Link } from "react-router-dom";
// import devPhoto from "../assets/dev.jpg"; // Uncomment if you have the image

export default function Team() {
  return (
    <main className="section-pad">
      <div className="container">
        <div
          className="glass-panel"
          style={{ display: "flex", gap: "3rem", alignItems: "center" }}
        >
          <div
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "20px",
              background: "var(--border-glass)",
            }}
          >
            {/* <img src={devPhoto} alt="Developer" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '20px' }} /> */}
          </div>

          <div>
            <span style={{ color: "var(--accent)", fontWeight: 600 }}>
              Lead Developer
            </span>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
              Gio Patrick G. Cimeni
            </h1>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.1rem",
                marginBottom: "2rem",
              }}
            >
              Focused on creating seamless digital experiences through clean
              design and efficient code.
            </p>

            <Link to="/projects" className="btn-primary">
              View Portfolio
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
