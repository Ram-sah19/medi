import { useMemo } from 'react';
import { TrendingUp, TrendingDown, Brain, Heart, Waves, Target, Sparkles, Calendar } from 'lucide-react';
import { useStress } from '../../context/StressContext';
import { useJournal } from '../../context/JournalContext';
import { generateWeeklyInsights } from '../../utils/insightsEngine';
import InsightCard from './InsightCard';
import TriggerAnalysis from './TriggerAnalysis';

export default function WeeklyReport() {
  const { weekData } = useStress();
  const { entries } = useJournal();

  const insights = useMemo(() => generateWeeklyInsights(weekData, entries), [weekData, entries]);

  const TrendIcon = insights.changePercent <= 0 ? TrendingDown : TrendingUp;
  const trendColor = insights.changePercent <= 0 ? '#00d4aa' : '#ef4444';
  const trendLabel = insights.changePercent <= 0 ? 'Improved' : 'Increased';

  return (
    <div>
      {/* Summary Row */}
      <div className="stats-row" style={{ marginBottom: '24px' }}>
        <div className="glass-card stat-card">
          <div className="stat-value" style={{ color: '#7c3aed' }}>{insights.avgStress}</div>
          <div className="stat-label">Avg Stress</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value" style={{ color: '#ef4444' }}>{insights.avgHr} <span style={{ fontSize: '0.7rem' }}>BPM</span></div>
          <div className="stat-label">Avg Heart Rate</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value" style={{ color: '#06b6d4' }}>{insights.avgHrv} <span style={{ fontSize: '0.7rem' }}>ms</span></div>
          <div className="stat-label">Avg HRV</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-value" style={{ color: trendColor }}>
            {Math.abs(insights.changePercent)}%
          </div>
          <div className="stat-label">{trendLabel} vs last week</div>
        </div>
      </div>

      <div className="insights-grid">
        {/* Best/Worst Days */}
        <InsightCard icon={<Calendar size={20} />} title="Week Overview" color="#7c3aed">
          <ul className="insight-list">
            <li>
              <span>Most Stressful Day</span>
              <span style={{ color: '#ff7043', fontWeight: 600 }}>
                {insights.mostStressfulDay?.dayName} ({insights.mostStressfulDay?.avgStress})
              </span>
            </li>
            <li>
              <span>Calmest Day</span>
              <span style={{ color: '#00d4aa', fontWeight: 600 }}>
                {insights.calmestDay?.dayName} ({insights.calmestDay?.avgStress})
              </span>
            </li>
            <li>
              <span>Journal Entries</span>
              <span style={{ fontWeight: 600 }}>{insights.totalEntries}</span>
            </li>
          </ul>
        </InsightCard>

        {/* Triggers */}
        <TriggerAnalysis triggers={insights.topTriggers} />

        {/* Mood Distribution */}
        <InsightCard icon={<Sparkles size={20} />} title="Mood Distribution" color="#f472b6">
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {Object.entries(insights.moodDistribution).map(([mood, count]) => (
              <div key={mood} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem' }}>{mood}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>{count}x</div>
              </div>
            ))}
          </div>
          {Object.keys(insights.moodDistribution).length === 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Add journal entries to see mood data.</p>
          )}
        </InsightCard>

        {/* AI Tips */}
        <InsightCard icon={<Brain size={20} />} title="AI Recommendations" color="#06b6d4">
          {insights.tips.map((tip, i) => (
            <div key={i} className="insight-tip" style={{ marginTop: i > 0 ? '12px' : '0' }}>
              💡 {tip}
            </div>
          ))}
        </InsightCard>
      </div>
    </div>
  );
}
