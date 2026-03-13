/* Reusable recharts tooltip */
const ChartTip = ({ active, payload, label, suffix = "" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#fff", border: "1px solid #EBEBEB", borderRadius: 10,
      padding: "8px 14px", fontSize: 12, fontFamily: "'Figtree', sans-serif",
      boxShadow: "0 8px 24px rgba(0,0,0,.08)",
    }}>
      <p style={{ color: "#888", marginBottom: 2 }}>{label}</p>
      <p style={{ color: "#0F0F0F", fontWeight: 600 }}>
        {payload[0].value}{suffix}
      </p>
    </div>
  );
};

export const TipCount   = (props) => <ChartTip {...props} />;
export const TipPercent = (props) => <ChartTip {...props} suffix="%" />;
export const TipDays    = (props) => <ChartTip {...props} suffix=" days" />;