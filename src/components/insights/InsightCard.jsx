export default function InsightCard({ icon, title, color, children }) {
  return (
    <div className="glass-card">
      <div className="insight-card-header">
        <div className="insight-card-icon" style={{ background: `${color}20`, color }}>
          {icon}
        </div>
        <h3>{title}</h3>
      </div>
      {children}
    </div>
  );
}
