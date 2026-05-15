import { AlertTriangle } from 'lucide-react';
import InsightCard from './InsightCard';

export default function TriggerAnalysis({ triggers }) {
  if (!triggers || triggers.length === 0) {
    return (
      <InsightCard icon={<AlertTriangle size={20} />} title="Stress Triggers" color="#ff7043">
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Add more journal entries with tags to see trigger analysis.
        </p>
      </InsightCard>
    );
  }

  const maxCount = Math.max(...triggers.map(t => t.count));

  return (
    <InsightCard icon={<AlertTriangle size={20} />} title="Top Stress Triggers" color="#ff7043">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {triggers.map(({ tag, count }) => (
          <div key={tag}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.85rem', textTransform: 'capitalize' }}>{tag}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{count} mentions</span>
            </div>
            <div style={{ height: '6px', background: 'var(--bg-glass)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                width: `${(count / maxCount) * 100}%`,
                background: 'linear-gradient(90deg, #ff7043, #ef4444)',
                borderRadius: '3px',
                transition: 'width 0.5s ease',
              }} />
            </div>
          </div>
        ))}
      </div>
    </InsightCard>
  );
}
