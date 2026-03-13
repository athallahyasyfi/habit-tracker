import { useState } from "react";
import { DAYS, MONTHS, ACCENT, SEED_HABITS, dateKey, getWeekDates } from "../constants";
import Sidebar        from "./Sidebar";
import KpiStrip       from "./KpiStrip";
import WeekView       from "./WeekView";
import Statistics     from "./Statistics";
import AddHabitModal  from "./AddHabitModal";

export default function HabitTracker() {
  const [habits, setHabits] = useState(SEED_HABITS);
  const [logs,   setLogs]   = useState({});
  const [tab,    setTab]    = useState("week");
  const [modal,  setModal]  = useState(false);

  const weekDates = getWeekDates();
  const today     = new Date();

  const toggle  = (id, d) => {
    const k = `${id}_${dateKey(d)}`;
    setLogs(p => ({ ...p, [k]: !p[k] }));
  };
  const isDone    = (id, d) => !!logs[`${id}_${dateKey(d)}`];
  const getStreak = (id) => {
    let s = 0, d = new Date();
    while (isDone(id, d)) { s++; d.setDate(d.getDate() - 1); }
    return s;
  };

  const totalToday = habits.filter(h => isDone(h.id, today)).length;
  const pct        = habits.length
    ? Math.round((totalToday / habits.length) * 100)
    : 0;

  const handleAddHabit = ({ name, category }) => {
    setHabits(p => [...p, { id: Date.now(), name, category }]);
    setModal(false);
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#FAFAFA",
      fontFamily: "'Figtree', sans-serif", color: "#0F0F0F",
      display: "flex",
    }}>

      {/* ── global styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .nav-item {
          display: flex; align-items: center; gap: 10px; width: 100%;
          padding: 9px 12px; border-radius: 9px; border: none; background: none;
          cursor: pointer; font-family: 'Figtree', sans-serif; font-size: 13.5px;
          font-weight: 500; color: #888; transition: all .15s; text-align: left;
        }
        .nav-item:hover  { background: #F3F3F3; color: #0F0F0F; }
        .nav-item.active { background: #F0F0FE; color: ${ACCENT}; font-weight: 600; }

        .cell {
          width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid #E8E8E8;
          background: #fff; cursor: pointer; display: flex; align-items: center;
          justify-content: center; transition: all .13s; flex-shrink: 0;
        }
        .cell:hover:not(:disabled) { border-color: ${ACCENT}; background: #EEF2FF; }
        .cell.on  { background: ${ACCENT}; border-color: ${ACCENT}; }
        .cell.on:hover { background: #4338CA; border-color: #4338CA; }
        .cell:disabled { opacity: .2; cursor: default; }

        .hrow {
          background: #fff; border: 1px solid #F0F0F0; border-radius: 12px;
          padding: 14px 16px; transition: box-shadow .18s;
        }
        .hrow:hover { box-shadow: 0 2px 16px rgba(0,0,0,.06); border-color: #E8E8E8; }
        .hrow:hover .xbtn { opacity: 1; }
        .xbtn {
          opacity: 0; background: none; border: none; color: #C8C8C8; cursor: pointer;
          font-size: 18px; line-height: 1; padding: 2px 5px; border-radius: 5px;
          transition: all .13s;
        }
        .xbtn:hover { color: #EF4444; background: #FEF2F2; }

        .overlay {
          position: fixed; inset: 0; background: rgba(15,15,15,.18);
          backdrop-filter: blur(6px); display: flex; align-items: center;
          justify-content: center; z-index: 99;
        }
        .modal {
          background: #fff; border-radius: 18px; padding: 32px; width: 380px;
          box-shadow: 0 32px 80px rgba(0,0,0,.12); animation: pop .2s ease;
        }
        @keyframes pop {
          from { transform: scale(.96) translateY(8px); opacity: 0; }
          to   { transform: scale(1)   translateY(0);   opacity: 1; }
        }

        .label {
          font-size: 11px; font-weight: 700; letter-spacing: .1em; color: #AAAAAA;
          text-transform: uppercase; display: block; margin-bottom: 7px;
        }
        .finput {
          width: 100%; background: #FAFAFA; border: 1.5px solid #EBEBEB;
          border-radius: 10px; padding: 11px 14px; font-family: 'Figtree', sans-serif;
          font-size: 14px; color: #0F0F0F; outline: none; transition: border-color .13s;
        }
        .finput:focus { border-color: ${ACCENT}; background: #fff; }
        .finput::placeholder { color: #CCCCCC; }

        .btn-primary {
          background: ${ACCENT}; color: #fff; border: none; padding: 11px 22px;
          border-radius: 10px; font-family: 'Figtree', sans-serif; font-weight: 600;
          font-size: 13px; cursor: pointer; transition: all .13s; letter-spacing: .02em;
        }
        .btn-primary:hover { background: #4338CA; transform: translateY(-1px); }
        .btn-ghost {
          background: none; border: 1.5px solid #E8E8E8; color: #666; padding: 10px 22px;
          border-radius: 10px; font-family: 'Figtree', sans-serif; font-weight: 500;
          font-size: 13px; cursor: pointer; transition: all .13s;
        }
        .btn-ghost:hover { border-color: #BBBBBB; color: #333; }

        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #E8E8E8; border-radius: 4px; }
      `}</style>

      {/* ── Sidebar ── */}
      <Sidebar
        habits={habits}
        tab={tab}
        setTab={setTab}
        isDone={isDone}
        today={today}
        onAdd={() => setModal(true)}
      />

      {/* ── Main ── */}
      <main style={{ flex: 1, padding: "40px 40px 80px", overflow: "auto", minWidth: 0 }}>

        {/* Page header */}
        <div style={{ marginBottom: 32 }}>
          <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: ".14em",
            color: "#BBBBBB", textTransform: "uppercase", marginBottom: 5,
          }}>
            {DAYS[today.getDay()]} · {MONTHS[today.getMonth()]} {today.getDate()}, {today.getFullYear()}
          </p>
          <h1 style={{
            fontSize: 26, fontWeight: 800, color: "#0F0F0F",
            letterSpacing: "-.035em", lineHeight: 1,
          }}>
            {tab === "week" ? "This Week" : "Statistics"}
          </h1>
        </div>

        {/* KPI strip */}
        <KpiStrip
          totalToday={totalToday}
          habits={habits}
          pct={pct}
          getStreak={getStreak}
        />

        {/* Tab content */}
        {tab === "week" && (
          <WeekView
            habits={habits}
            setHabits={setHabits}
            weekDates={weekDates}
            today={today}
            isDone={isDone}
            toggle={toggle}
          />
        )}

        {tab === "stats" && (
          <Statistics
            habits={habits}
            logs={logs}
            weekDates={weekDates}
            today={today}
            getStreak={getStreak}
          />
        )}
      </main>

      {/* ── Modal ── */}
      {modal && (
        <AddHabitModal
          onClose={() => setModal(false)}
          onAdd={handleAddHabit}
        />
      )}
    </div>
  );
}