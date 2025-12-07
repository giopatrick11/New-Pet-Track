import { useState } from "react";

const tabs = [
  {
    title: "Profiles",
    text: "Create detailed profiles with age, breed, and medical notes for every pet in your care.",
  },
  {
    title: "Vaccinations",
    text: "Keep a digital record of vaccine dates and receive reminders for boosters.",
  },
  {
    title: "Appointments",
    text: "Schedule vet visits and grooming sessions with built-in calendar alerts.",
  },
  {
    title: "Medications",
    text: "Track treatments, dosages, and daily schedules to ensure compliance.",
  },
];

export default function FeatureTabs() {
  const [active, setActive] = useState(0);

  return (
    <section id="features" className="section-pad">
      <div className="container">
        <div className="tabs-nav">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`tab-btn ${active === index ? "active" : ""}`}
              onClick={() => setActive(index)}
            >
              {tab.title}
            </button>
          ))}
        </div>

        <div
          className="glass-panel"
          style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}
        >
          <h2>{tabs[active].title}</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }}>
            {tabs[active].text}
          </p>
        </div>
      </div>
    </section>
  );
}
