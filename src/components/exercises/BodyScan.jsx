import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Play, SkipForward } from 'lucide-react';

export default function BodyScan({ exercise, onBack }) {
  const [stepIdx, setStepIdx] = useState(-1); // -1 = intro
  const [isRunning, setIsRunning] = useState(false);
  const [timer, setTimer] = useState(0);
  const intervalRef = useRef(null);
  const steps = exercise.steps;
  const stepDuration = 15; // seconds per body part

  useEffect(() => {
    if (!isRunning || stepIdx < 0) return;
    intervalRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev >= stepDuration - 1) {
          if (stepIdx < steps.length - 1) {
            setStepIdx(i => i + 1);
            return 0;
          } else {
            setIsRunning(false);
            setStepIdx(steps.length); // done
            return 0;
          }
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isRunning, stepIdx, steps]);

  const start = () => { setStepIdx(0); setIsRunning(true); setTimer(0); };
  const next = () => {
    if (stepIdx < steps.length - 1) { setStepIdx(i => i + 1); setTimer(0); }
    else { setIsRunning(false); setStepIdx(steps.length); }
  };
  const progress = stepIdx >= 0 ? ((stepIdx + (timer / stepDuration)) / steps.length) * 100 : 0;

  return (
    <div>
      <button className="back-btn" onClick={onBack}><ArrowLeft size={18} /> Back to Exercises</button>
      <div className="body-scan-screen">
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{exercise.title}</h2>

        {stepIdx < 0 && (
          <>
            <p style={{ color: 'var(--text-secondary)', marginTop: '12px', maxWidth: '400px' }}>
              Find a comfortable position. Close your eyes and take a few deep breaths before we begin.
            </p>
            <div style={{ marginTop: '32px' }}>
              <button className="btn btn-primary" onClick={start}><Play size={18} /> Begin Scan</button>
            </div>
          </>
        )}

        {stepIdx >= 0 && stepIdx < steps.length && (
          <>
            <div className="body-part-indicator">{steps[stepIdx].part}</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '12px' }}>{steps[stepIdx].name}</h3>
            <p className="body-scan-instruction">{steps[stepIdx].instruction}</p>
            <div className="body-scan-progress">
              <div className="body-scan-progress-bar" style={{ width: `${progress}%` }} />
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '12px' }}>
              Step {stepIdx + 1} of {steps.length} • {stepDuration - timer}s
            </p>
            <button className="btn btn-secondary" onClick={next} style={{ marginTop: '20px' }}>
              <SkipForward size={16} /> Next Area
            </button>
          </>
        )}

        {stepIdx >= steps.length && (
          <>
            <div style={{ fontSize: '4rem', margin: '32px 0' }}>✨</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Body Scan Complete</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              Well done! Take a moment to notice how your body feels now.
            </p>
            <button className="btn btn-primary" onClick={onBack} style={{ marginTop: '24px' }}>
              Done
            </button>
          </>
        )}
      </div>
    </div>
  );
}
