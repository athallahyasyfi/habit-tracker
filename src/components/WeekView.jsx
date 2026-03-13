import { DAYS, ACCENT, dateKey } from "../constants";

export default function WeekView({ habits, setHabits, weekDates, today, isDone, toggle }) {
  return (
    <div>
      {/* Day headers */}
      <div style={{
        display: "grid", gridTemplateColumns: "200px repeat(7, 44px)",
        gap: 8, alignItems: "center", marginBottom: 8, paddingLeft: 16,
      }}>
        <div />
        {weekDates.map((d, i) => {
          const isT = dateKey(d) === dateKey(today);
          return (
            <div key={i} style={{ textAlign: "center" }}>
              <p style={{
                fontSize: 9, fontWeight: 700, letterSpacing: ".12em",
                color: isT ? ACCENT : "#CCCCCC",
              }}>
                {DAYS[d.getDay()].slice(0, 2).toUpperCase()}
              </p>
              <p style={{
                fontSize: 13, fontWeight: isT ? 700 : 400,
                color: isT ? ACCENT : "#CCCCCC", marginTop: 3,
              }}>
                {d.getDate()}
              </p>
            </div>
          );
        })}
      </div>

      {/* Habit rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {habits.length === 0 && (
          <div style={{ textAlign: "center", padding: "64px 0", color: "#CCC", fontSize: 14 }}>
            No habits yet — click "+ New Habit" to start.
          </div>
        )}

        {habits.map(habit => (
          <div key={habit.id} className="hrow" style={{
            display: "grid", gridTemplateColumns: "200px repeat(7, 44px)",
            gap: 8, alignItems: "center",
          }}>
            {/* Habit name */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: 14, fontWeight: 500, color: "#0F0F0F",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {habit.name}
                </p>
                <p style={{
                  fontSize: 10, color: "#CCCCCC", fontWeight: 700,
                  letterSpacing: ".08em", marginTop: 2,
                }}>
                  {habit.category.toUpperCase()}
                </p>
              </div>
              <button
                className="xbtn"
                onClick={() => setHabits(p => p.filter(h => h.id !== habit.id))}
              >×</button>
            </div>

            {/* Check cells */}
            {weekDates.map((d, i) => {
              const done   = isDone(habit.id, d);
              const future = d > today && dateKey(d) !== dateKey(today);
              return (
                <div key={i} style={{ display: "flex", justifyContent: "center" }}>
                  <button
                    className={`cell ${done ? "on" : ""}`}
                    disabled={future}
                    onClick={() => toggle(habit.id, d)}
                  >
                    {done && (
                      <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                        <path d="M1 4.5L4.5 8L11 1" stroke="white"
                          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}