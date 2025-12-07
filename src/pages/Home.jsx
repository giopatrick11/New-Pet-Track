import { Link } from "react-router-dom";
import FeatureTabs from "../components/FeatureTabs.jsx";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>Seamless pet care management.</h1>
          <p className="lead">
            Track vaccinations, appointments, and health profiles in one simple,
            elegant dashboard.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              marginBottom: "3rem",
            }}
          >
            <Link to="/idea" className="btn-primary">
              Read the Concept
            </Link>
            <a href="#features" className="btn-secondary">
              Learn more &darr;
            </a>
          </div>

          {/* --- STATIC MOCK DASHBOARD --- */}
          <div className="mock-window">
            <div className="mock-header">
              <div className="traffic-dot dot-red"></div>
              <div className="traffic-dot dot-yellow"></div>
              <div className="traffic-dot dot-green"></div>
            </div>

            <div className="mock-body">
              <div className="mock-sidebar">
                <div
                  className="skeleton-line"
                  style={{ width: "60%", height: "14px", marginBottom: "10px" }}
                ></div>
                <div className="skeleton-line" style={{ width: "100%" }}></div>
                <div className="skeleton-line" style={{ width: "80%" }}></div>
                <div className="skeleton-line" style={{ width: "90%" }}></div>
                <div style={{ marginTop: "auto" }}>
                  <div className="skeleton-line" style={{ width: "40%" }}></div>
                </div>
              </div>

              <div className="mock-content">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "30px",
                  }}
                >
                  <div
                    className="skeleton-line"
                    style={{ width: "200px", height: "24px" }}
                  ></div>
                  <div
                    className="skeleton-line"
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                    }}
                  ></div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "20px",
                  }}
                >
                  <div className="skeleton-card"></div>
                  <div className="skeleton-card"></div>
                  <div className="skeleton-card"></div>
                </div>

                <div
                  className="skeleton-card"
                  style={{ marginTop: "20px", height: "200px" }}
                ></div>
              </div>
            </div>
          </div>
          {/* --- END STATIC DASHBOARD --- */}
        </div>
      </section>

      <FeatureTabs />
    </main>
  );
}
