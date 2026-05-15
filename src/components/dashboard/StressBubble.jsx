import { useStress } from '../../context/StressContext';

export default function StressBubble() {
  const { stressScore, stressLevel } = useStress();

  const bgGradient = stressScore <= 25
    ? 'radial-gradient(circle, #00d4aa, #059669)'
    : stressScore <= 50
      ? 'radial-gradient(circle, #ffc107, #f59e0b)'
      : stressScore <= 75
        ? 'radial-gradient(circle, #ff7043, #ea580c)'
        : 'radial-gradient(circle, #ef4444, #dc2626)';

  return (
    <div className="stress-bubble-container">
      <div className="stress-bubble" style={{ background: bgGradient }}>
        <span className="score">{stressScore}</span>
        <span className="label">Stress Score</span>
      </div>
      <p className="stress-bubble-status" style={{ color: stressLevel.color }}>
        {stressLevel.emoji} {stressLevel.label}
      </p>
    </div>
  );
}
