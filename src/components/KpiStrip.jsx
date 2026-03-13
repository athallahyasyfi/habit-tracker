import { ACCENT } from "../constants";

export default function KpiStrip({ totalToday, habits, pct, getStreak }) {
  const activeStreaks = habits.filter(h => getStreak(h.id) > 0).length;

  const cards = [
    { label: "Completed Today", val: `${totalToday} / ${habits.length}` },
    { label: "Today's Progress", val: `${pct}%`,                        bar: true },
    { label: "Active Streaks",   val: activeStreaks                               },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 28 }}>
      {cards.map(({ label, val, bar }, i) => (
        <div key={i} style={{
          background: "#fff", border: "1px solid #F0F0F0",
          borderRadius: 14, padding: "18px 20px",
        }}>
          <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: ".09em",
            color: "#BBBBBB", textTransform: "uppercase", marginBottom: 10,
          }}>{label}</p>

          <p style={{
            fontSize: 28, fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1,
            color: i === 1 && pct === 100 ? ACCENT : "#0F0F0F",
          }}>{val}</p>

          {bar && (
            <div style={{
              marginTop: 10, background: "#F3F3F3",
              borderRadius: 99, height: 4, overflow: "hidden",
            }}>
              <div style={{
                width: `${pct}%`, height: "100%", background: ACCENT, borderRadius: 99,
                transition: "width .5s cubic-bezier(.4,0,.2,1)",
              }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}