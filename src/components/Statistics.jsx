import { useMemo } from "react";
import { DAYS, ACCENT, ACCENT_LIGHT, dateKey } from "../constants";
import DailyBar  from "./charts/DailyBar";
import TrendArea from "./charts/TrendArea";
import HabitBar  from "./charts/HabitBar";

export default function Statistics({ habits, logs, weekDates, today, getStreak }) {
  const weekBarData = weekDates.map(d => ({
    day:   DAYS[d.getDay()].slice(0, 2),
    val:   habits.filter(h => !!logs[`${h.id}_${dateKey(d)}`]).length,
    today: dateKey(d) === dateKey(today),
  }));

  const habitBar = habits.map(h => ({
    name: h.name.length > 13 ? h.name.slice(0, 13) + "…" : h.name,
    val:  weekDates.filter(d => !!logs[`${h.id}_${dateKey(d)}`]).length,
  }));

  const trend = useMemo(() => {
    const thisWk = weekDates.reduce(
      (a, d) => a + habits.filter(h => !!logs[`${h.id}_${dateKey(d)}`]).length,
      0
    );
    const max = habits.length * 7 || 1;
    return [
      { w: "W−3", v: 38 },
      { w: "W−2", v: 54 },
      { w: "W−1", v: 67 },
      { w: "Now",  v: Math.round((thisWk / max) * 100) },
    ];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logs, habits]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

      {/* Top row: bar + area */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <DailyBar  weekBarData={weekBarData} maxVal={habits.length} />
        <TrendArea trend={trend} />
      </div>

      {/* Horizontal habit bar */}
      <HabitBar habitBar={habitBar} />

      {/* Streak cards */}
      <div>
        <p style={{
          fontSize: 14, fontWeight: 700, color: "#0F0F0F",
          letterSpacing: "-.02em", marginBottom: 14,
        }}>Streaks</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px,1fr))",
          gap: 10,
        }}>
          {habits.map(h => {
            const s = getStreak(h.id);
            return (
              <div key={h.id} style={{
                borderRadius: 12, padding: "18px 20px",
                border: `1px solid ${s > 0 ? "#C7D7FD" : "#F0F0F0"}`,
                background: s > 0 ? ACCENT_LIGHT : "#FAFAFA",
              }}>
                <p style={{
                  fontSize: 36, fontWeight: 800, letterSpacing: "-.04em",
                  color: s > 0 ? ACCENT : "#E0E0E0", lineHeight: 1,
                }}>{s}</p>
                <p style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: ".1em",
                  color: s > 0 ? "#818CF8" : "#D0D0D0", marginTop: 5,
                }}>DAY STREAK</p>
                <div style={{
                  height: 1,
                  background: s > 0 ? "#C7D7FD" : "#EEEEEE",
                  margin: "12px 0",
                }} />
                <p style={{ fontSize: 13, fontWeight: 500, color: "#333" }}>{h.name}</p>
                <p style={{
                  fontSize: 10, color: "#C0C0C0", fontWeight: 700,
                  letterSpacing: ".08em", marginTop: 3,
                }}>{h.category.toUpperCase()}</p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}