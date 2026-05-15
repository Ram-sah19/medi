import { Heart } from 'lucide-react';
import { useStress } from '../../context/StressContext';

export default function HeartRateCard() {
  const { hr } = useStress();

  return (
    <div className="glass-card">
      <div className="metric-card">
        <div className="metric-icon hr">
          <Heart size={24} className="hr-pulse" />
        </div>
        <div>
          <div className="metric-value">
            {hr} <span className="metric-unit">BPM</span>
          </div>
          <div className="metric-label">Heart Rate</div>
        </div>
      </div>
    </div>
  );
}
