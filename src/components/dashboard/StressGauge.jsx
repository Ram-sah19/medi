import { Activity, Waves } from 'lucide-react';
import { useStress } from '../../context/StressContext';

export default function StressGauge() {
  const { hrv, stressScore } = useStress();

  return (
    <>
      <div className="glass-card">
        <div className="metric-card">
          <div className="metric-icon hrv">
            <Waves size={24} />
          </div>
          <div>
            <div className="metric-value">
              {hrv} <span className="metric-unit">ms</span>
            </div>
            <div className="metric-label">HRV (RMSSD)</div>
          </div>
        </div>
      </div>
    </>
  );
}
