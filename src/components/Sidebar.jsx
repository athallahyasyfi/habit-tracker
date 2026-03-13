import { ACCENT, DAYS, MONTHS } from "../constants";

export default function Sidebar({ habits, tab, setTab, isDone, today, onAdd }) {
  return (
    <aside style={{
      width: 220, background: "#fff", borderRight: "1px solid #F0F0F0",
      padding: "32px 16px", display: "flex", flexDirection: "column",
      gap: 2, position: "sticky", top: 0, height: "100vh", flexShrink: 0,
    }}>

      {/* Nav */}
      <button className={`nav-item ${tab === "week" ? "active" : ""}`} onClick={() => setTab("week")}>
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <rect x="1" y="4" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M1 7h13" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M5 1v3M10 1v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
        Week View
      </button>

      <button className={`nav-item ${tab === "stats" ? "active" : ""}`} onClick={() => setTab("stats")}>
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <path d="M2 13V8M6 13V5M10 13V9M13 13V3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
        Statistics
      </button>

      {/* Divider */}
      <div style={{ height: 1, background: "#F3F3F3", margin: "16px 0" }} />

      {/* Habits list */}
      <p style={{
        fontSize: 11, fontWeight: 700, letterSpacing: ".1em", color: "#C0C0C0",
        padding: "0 12px", marginBottom: 8,
      }}>HABITS</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 1, overflow: "auto", flex: 1 }}>
        {habits.map(h => (
          <div key={h.id} style={{
            padding: "7px 12px", borderRadius: 8,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <div style={{
              width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
              background: isDone(h.id, today) ? ACCENT : "#E0E0E0",
            }} />
            <span style={{
              fontSize: 13, fontWeight: isDone(h.id, today) ? 500 : 400,
              color: isDone(h.id, today) ? "#0F0F0F" : "#999",
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>
              {h.name}
            </span>
          </div>
        ))}
      </div>

      {/* Add button */}
      <button className="btn-primary" style={{ width: "100%", marginTop: 16 }} onClick={onAdd}>
        + New Habit
      </button>
    </aside>
  );
}