import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { TipCount } from "./ChartTip";
import { ACCENT } from "../../constants";

/* weekBarData: [{ day, val, today }] */
export default function DailyBar({ weekBarData, maxVal }) {
  return (
    <div style={{
      background: "#fff", border: "1px solid #F0F0F0",
      borderRadius: 14, padding: 24,
    }}>
      <p style={{ fontSize: 14, fontWeight: 700, color: "#0F0F0F", letterSpacing: "-.02em", marginBottom: 2 }}>
        Daily Completions
      </p>
      <p style={{ fontSize: 12, color: "#BBBBBB", marginBottom: 22 }}>This week</p>

      <ResponsiveContainer width="100%" height={164}>
        <BarChart
          data={weekBarData}
          barSize={22}
          margin={{ top: 4, right: 4, left: -22, bottom: 0 }}
        >
          <XAxis
            dataKey="day"
            tick={{ fontFamily: "'Figtree',sans-serif", fontSize: 11, fill: "#CCCCCC" }}
            axisLine={false} tickLine={false}
          />
          <YAxis hide domain={[0, Math.max(maxVal, 1)]} />
          <Tooltip content={TipCount} cursor={{ fill: "#F8F8F8", radius: 6 }} />
          <Bar dataKey="val" radius={[7, 7, 3, 3]}>
            {weekBarData.map((e, i) => (
              <rect key={i} fill={e.today ? ACCENT : "#E8E8FF"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}