import { useState } from "react";

export default function AddHabitModal({ onClose, onAdd }) {
  const [name,     setName]     = useState("");
  const [category, setCategory] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd({ name, category: category || "General" });
    setName(""); setCategory("");
  };

  return (
    <div
      className="overlay"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-.03em" }}>
            New Habit
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none", border: "none", color: "#C8C8C8",
              cursor: "pointer", fontSize: 22, lineHeight: 1, padding: "2px 6px",
            }}
          >×</button>
        </div>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label className="label">Habit Name</label>
            <input
              className="finput"
              value={name}
              autoFocus
              placeholder="e.g. Morning Run"
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleAdd()}
            />
          </div>
          <div>
            <label className="label">Category</label>
            <input
              className="finput"
              value={category}
              placeholder="e.g. Health, Learning…"
              onChange={e => setCategory(e.target.value)}
            />
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button className="btn-ghost"   style={{ flex: 1 }} onClick={onClose}>Cancel</button>
            <button className="btn-primary" style={{ flex: 1 }} onClick={handleAdd}>Add Habit</button>
          </div>
        </div>
      </div>
    </div>
  );
}