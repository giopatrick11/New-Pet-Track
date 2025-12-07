import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark-mode");
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="header-logo">
          Pet Track
        </Link>

        <nav>
          <ul className="nav-list">
            <li>
              <Link to="/">Overview</Link>
            </li>
            <li>
              <Link to="/idea">Concept</Link>
            </li>
            <li>
              <Link to="/projects">Projects</Link>
            </li>
            <li>
              <Link to="/team">Team</Link>
            </li>
          </ul>
        </nav>

        <div style={{ display: "flex", alignItems: "center" }}>
          <button onClick={toggleTheme} className="theme-btn">
            {isDark ? "Light" : "Dark"}
          </button>
          <a
            href="#features"
            className="btn-primary"
            style={{ padding: "0.4rem 1rem", fontSize: "0.85rem" }}
          >
            Start
          </a>
        </div>
      </div>
    </header>
  );
}
