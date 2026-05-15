import WeeklyReport from '../components/insights/WeeklyReport';

export default function InsightsPage() {
  return (
    <>
      <div className="page-header">
        <h2>Weekly Insights</h2>
        <p>AI-powered analysis of your stress patterns and personalized recommendations</p>
      </div>
      <WeeklyReport />
    </>
  );
}
