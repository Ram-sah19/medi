import StatsCards from '../components/trends/StatsCards';
import TrendCharts from '../components/trends/TrendCharts';

export default function TrendsPage() {
  return (
    <>
      <div className="page-header">
        <h2>Stress Trends</h2>
        <p>Track your stress patterns over time</p>
      </div>
      <StatsCards />
      <TrendCharts />
    </>
  );
}
