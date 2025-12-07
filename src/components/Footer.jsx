import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cols">
          <div>
            <Link to="/" style={{ fontWeight: 600, fontSize: "1.1rem" }}>
              Pet Track
            </Link>
            <p
              style={{
                color: "var(--text-secondary)",
                marginTop: "0.5rem",
                fontSize: "0.9rem",
              }}
            >
              Caring made simple.
            </p>
          </div>

          <div className="footer-link-group">
            <Link to="/idea">Concept</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/team">Team</Link>
          </div>
        </div>

        <div
          style={{
            marginTop: "3rem",
            color: "var(--text-secondary)",
            fontSize: "0.8rem",
          }}
        >
          &copy; {new Date().getFullYear()} Pet Track. Designed by Gio Patrick
          G. Cimeni.
        </div>
      </div>
    </footer>
  );
}
