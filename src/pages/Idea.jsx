import { useState } from "react";

export default function Idea() {
  const problem = `Pet owners often lose track of critical health data like vaccination dates and treatments due to scattered paper records.`;
  const solution = `Pet Track is a unified web app for creating pet profiles, logging medical records, and automating health reminders.`;
  const [showSolution, setShowSolution] = useState(false);

  return (
    <main className="section-pad">
      <div className="container">
        <div className="glass-panel">
          <span
            style={{
              color: "var(--accent)",
              fontWeight: 600,
              textTransform: "uppercase",
              fontSize: "0.8rem",
            }}
          >
            Project Idea
          </span>
          <h1 style={{ fontSize: "2.5rem" }}>Pet Track</h1>

          <div style={{ margin: "2rem 0", minHeight: "80px" }}>
            <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>
              {showSolution ? solution : problem}
            </p>
          </div>

          <button
            className="btn-secondary"
            onClick={() => setShowSolution(!showSolution)}
            style={{ paddingLeft: 0 }}
          >
            {showSolution ? "View Problem Statement" : "View Solution"}
          </button>

          <hr
            style={{
              border: 0,
              borderTop: "1px solid var(--border-glass)",
              margin: "3rem 0",
            }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
            }}
          >
            <div>
              <h3>Technology Stack</h3>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  color: "var(--text-secondary)",
                }}
              >
                <li
                  style={{
                    padding: "0.5rem 0",
                    borderBottom: "1px solid var(--border-glass)",
                  }}
                >
                  <strong style={{ color: "var(--text-primary)" }}>
                    Front-end:
                  </strong>{" "}
                  React.js
                </li>
                <li
                  style={{
                    padding: "0.5rem 0",
                    borderBottom: "1px solid var(--border-glass)",
                  }}
                >
                  <strong style={{ color: "var(--text-primary)" }}>
                    Styling:
                  </strong>{" "}
                  CSS Glassmorphism
                </li>
                <li
                  style={{
                    padding: "0.5rem 0",
                    borderBottom: "1px solid var(--border-glass)",
                  }}
                >
                  <strong style={{ color: "var(--text-primary)" }}>
                    Back-end:
                  </strong>{" "}
                  REST API
                </li>
                <li
                  style={{
                    padding: "0.5rem 0",
                    borderBottom: "1px solid var(--border-glass)",
                  }}
                >
                  <strong style={{ color: "var(--text-primary)" }}>
                    Database:
                  </strong>{" "}
                  MySQL
                </li>
              </ul>
            </div>
            <div>
              <h3>Expected Outcome</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                A highly responsive, accessible dashboard that simplifies the
                cognitive load of pet care management for modern owners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
