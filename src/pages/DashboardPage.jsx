import StressBubble from '../components/dashboard/StressBubble';
import HeartRateCard from '../components/dashboard/HeartRateCard';
import StressGauge from '../components/dashboard/StressGauge';
import QuickActions from '../components/dashboard/QuickActions';
import MiniTimeline from '../components/dashboard/MiniTimeline';

export default function DashboardPage() {
  return (
    <>
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Real-time stress monitoring powered by AI</p>
      </div>
      <div className="dashboard-grid">
        <div className="glass-card span-2">
          <StressBubble />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <HeartRateCard />
          <StressGauge />
        </div>
        <QuickActions />
        <MiniTimeline />
      </div>
    </>
  );
}
