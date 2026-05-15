import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { simulateHeartRate, simulateHRV, getInitialVitals } from '../utils/stressSimulator';
import { calculateStressScore, getStressLevel } from '../utils/stressCalculator';
import { generateWeekData, generateMonthData } from '../data/sampleData';

const StressContext = createContext(null);

export function StressProvider({ children }) {
  const initial = getInitialVitals();
  const [hr, setHr] = useState(initial.hr);
  const [hrv, setHrv] = useState(initial.hrv);
  const [stressScore, setStressScore] = useState(28);
  const [stressLevel, setStressLevel] = useState(getStressLevel(28));
  const [history, setHistory] = useState([]);
  const [weekData] = useState(() => generateWeekData());
  const [monthData] = useState(() => generateMonthData());

  const updateVitals = useCallback(() => {
    const newHR = simulateHeartRate(hr);
    const newHRV = simulateHRV(hrv, stressScore);
    const newScore = calculateStressScore(newHR, newHRV);
    const newLevel = getStressLevel(newScore);

    setHr(newHR);
    setHrv(newHRV);
    setStressScore(newScore);
    setStressLevel(newLevel);
    setHistory(prev => {
      const next = [...prev, { hr: newHR, hrv: newHRV, stress: newScore, time: new Date() }];
      return next.length > 60 ? next.slice(-60) : next;
    });
  }, [hr, hrv, stressScore]);

  useEffect(() => {
    const interval = setInterval(updateVitals, 2000);
    return () => clearInterval(interval);
  }, [updateVitals]);

  return (
    <StressContext.Provider value={{ hr, hrv, stressScore, stressLevel, history, weekData, monthData }}>
      {children}
    </StressContext.Provider>
  );
}

export function useStress() {
  const ctx = useContext(StressContext);
  if (!ctx) throw new Error('useStress must be used within StressProvider');
  return ctx;
}
