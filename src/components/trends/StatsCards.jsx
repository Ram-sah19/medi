import { useStress } from '../../context/StressContext';
import { TrendingDown, TrendingUp, Heart, Waves } from 'lucide-react';

export default function StatsCards() {
  const { weekData } = useStress();
  const avgStress = Math.round(weekData.reduce((s, d) => s + d.avgStress, 0) / weekData.length);
  const avgHr = Math.round(weekData.reduce((s, d) => s + d.avgHr, 0) / weekData.length);
  const avgHrv = Math.round(weekData.reduce((s, d) => s + d.avgHrv, 0) / weekData.length);
  const maxStress = Math.max(...weekData.map(d => d.maxStress));

  const stats = [
    { label: 'Avg Stress', value: avgStress, color: '#7c3aed' },
    { label: 'Avg HR', value: `${avgHr} BPM`, color: '#ef4444' },
    { label: 'Avg HRV', value: `${avgHrv} ms`, color: '#06b6d4' },
    { label: 'Peak Stress', value: maxStress, color: '#ff7043' },
  ];

  return (
    <div className="stats-row">
      {stats.map(({ label, value, color }) => (
        <div key={label} className="glass-card stat-card">
          <div className="stat-value" style={{ color }}>{value}</div>
          <div className="stat-label">{label}</div>
        </div>
      ))}
    </div>
  );
}
