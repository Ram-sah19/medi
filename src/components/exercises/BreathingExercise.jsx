import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, Play, Pause, RotateCcw } from 'lucide-react';

export default function BreathingExercise({ exercise, onBack }) {
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState('ready'); // ready, inhale, hold1, exhale, hold2
  const [phaseTime, setPhaseTime] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef(null);
  const { pattern } = exercise;

  const phaseLabels = {
    ready: 'Press Start',
    inhale: 'Breathe In',
    hold1: 'Hold',
    exhale: 'Breathe Out',
    hold2: 'Hold',
  };

  const getNextPhase = useCallback((current) => {
    const order = ['inhale', 'hold1', 'exhale', 'hold2'];
    const idx = order.indexOf(current);
    const next = order[(idx + 1) % 4];
    // Skip phases with 0 duration
    if (pattern[next] === 0) return order[(idx + 2) % 4];
    return next;
  }, [pattern]);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setPhaseTime(prev => {
        const currentDuration = pattern[phase] || 0;
        if (prev >= currentDuration - 1) {
          const next = getNextPhase(phase);
          setPhase(next);
          if (next === 'inhale') setCycles(c => c + 1);
          return 0;
        }
        return prev + 1;
      });
      setTotalTime(t => t + 1);
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, phase, pattern, getNextPhase]);

  const start = () => {
    setIsRunning(true);
    setPhase('inhale');
    setPhaseTime(0);
  };

  const pause = () => setIsRunning(false);

  const reset = () => {
    setIsRunning(false);
    setPhase('ready');
    setPhaseTime(0);
    setTotalTime(0);
    setCycles(0);
  };

  const circleClass = phase === 'inhale' ? 'inhale' : phase === 'exhale' ? 'exhale' : phase.startsWith('hold') ? 'hold' : '';

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={18} /> Back to Exercises
      </button>
      <div className="breathing-screen">
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{exercise.title}</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
          Cycle {cycles + 1} • {formatTime(totalTime)}
        </p>

        <div className="breathing-circle-wrap">
          <div
            className={`breathing-circle ${circleClass}`}
            style={{
              background: `radial-gradient(circle, ${exercise.color}88, ${exercise.color}22)`,
              boxShadow: `0 0 60px ${exercise.color}33`,
            }}
          >
            <span className="breathing-circle-text">{phaseLabels[phase]}</span>
          </div>
        </div>

        {phase !== 'ready' && (
          <div className="breathing-timer">
            {pattern[phase] - phaseTime}
          </div>
        )}

        <div className="breathing-controls">
          {!isRunning && phase === 'ready' && (
            <button className="btn btn-primary" onClick={start}><Play size={18} /> Start</button>
          )}
          {isRunning && (
            <button className="btn btn-secondary" onClick={pause}><Pause size={18} /> Pause</button>
          )}
          {!isRunning && phase !== 'ready' && (
            <button className="btn btn-primary" onClick={start}><Play size={18} /> Resume</button>
          )}
          {phase !== 'ready' && (
            <button className="btn btn-secondary" onClick={reset}><RotateCcw size={18} /> Reset</button>
          )}
        </div>
      </div>
    </div>
  );
}
