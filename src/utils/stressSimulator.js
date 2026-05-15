// Simulates realistic heart rate and HRV data streams

let currentHR = 72;
let currentHRV = 55;

function gaussianRandom(mean = 0, stdev = 1) {
  const u = 1 - Math.random();
  const v = Math.random();
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  return z * stdev + mean;
}

export function simulateHeartRate(prevHR) {
  const base = prevHR || currentHR;
  const timeOfDay = new Date().getHours();
  // Higher HR during day, lower at night
  const circadianOffset = timeOfDay >= 8 && timeOfDay <= 20 ? 5 : -5;
  const noise = gaussianRandom(0, 2);
  const meanReversion = (72 + circadianOffset - base) * 0.05;
  const newHR = base + noise + meanReversion;
  currentHR = Math.max(55, Math.min(120, Math.round(newHR)));
  return currentHR;
}

export function simulateHRV(prevHRV, currentStress) {
  const base = prevHRV || currentHRV;
  const stressFactor = currentStress ? -currentStress * 0.3 : 0;
  const noise = gaussianRandom(0, 3);
  const meanReversion = (55 + stressFactor - base) * 0.08;
  const newHRV = base + noise + meanReversion;
  currentHRV = Math.max(15, Math.min(90, Math.round(newHRV)));
  return currentHRV;
}

export function getInitialVitals() {
  return { hr: 72, hrv: 55 };
}
