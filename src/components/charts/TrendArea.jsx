import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { TipPercent } from "./ChartTip";
import { ACCENT } from "../../constants";

/* trend: [{ w, v }] */
export default function TrendArea({ trend }) {
  return (
    <div style={{
      background: "#fff", border: "1px solid #F0F0F0",
      borderRadius: 14, padding: 24,
    }}>
      <p style={{ fontSize: 14, fontWeight: 700, color: "#0F0F0F", letterSpacing: "-.02em", marginBottom: 2 }}>
        Completion Rate
      </p>
      <p style={{ fontSize: 12, color: "#BBBBBB", marginBottom: 22 }}>4-week trend</p>

      <ResponsiveContainer width="100%" height={164}>
        <AreaChart data={trend} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={ACCENT} stopOpacity={.14} />
              <stop offset="100%" stopColor={ACCENT} stopOpacity={0}   />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="w"
            tick={{ fontFamily: "'Figtree',sans-serif", fontSize: 11, fill: "#CCCCCC" }}
            axisLine={false} tickLine={false}
          />
          <YAxis hide domain={[0, 100]} />
          <CartesianGrid vertical={false} stroke="#F3F3F3" />
          <Tooltip content={TipPercent} cursor={{ stroke: "#EBEBEB", strokeWidth: 1 }} />
          <Area
            type="monotone" dataKey="v"
            stroke={ACCENT} strokeWidth={2}
            fill="url(#areaGrad)"
            dot={{ fill: ACCENT, r: 4, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: ACCENT, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}