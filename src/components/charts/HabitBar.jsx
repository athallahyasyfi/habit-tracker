import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { TipDays } from "./ChartTip";
import { ACCENT } from "../../constants";

/* habitBar: [{ name, val }] */
export default function HabitBar({ habitBar }) {
  if (!habitBar.length) return null;

  return (
    <div style={{
      background: "#fff", border: "1px solid #F0F0F0",
      borderRadius: 14, padding: 24,
    }}>
      <p style={{ fontSize: 14, fontWeight: 700, color: "#0F0F0F", letterSpacing: "-.02em", marginBottom: 2 }}>
        Habit Performance
      </p>
      <p style={{ fontSize: 12, color: "#BBBBBB", marginBottom: 22 }}>
        Days completed this week (out of 7)
      </p>

      <ResponsiveContainer width="100%" height={Math.max(habitBar.length * 52, 90)}>
        <BarChart
          data={habitBar}
          layout="vertical"
          barSize={11}
          margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
        >
          <XAxis
            type="number" domain={[0, 7]} ticks={[0,1,2,3,4,5,6,7]}
            tick={{ fontFamily: "'Figtree',sans-serif", fontSize: 11, fill: "#CCCCCC" }}
            axisLine={false} tickLine={false}
          />
          <YAxis
            type="category" dataKey="name" width={120}
            tick={{ fontFamily: "'Figtree',sans-serif", fontSize: 13, fill: "#444" }}
            axisLine={false} tickLine={false}
          />
          <CartesianGrid horizontal={false} stroke="#F5F5F5" />
          <Tooltip content={TipDays} cursor={{ fill: "#F8F8F8" }} />
          <Bar
            dataKey="val" radius={[0, 6, 6, 0]} fill={ACCENT}
            background={{ fill: "#F5F5F5", radius: [0, 6, 6, 0] }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}