// Calculates a 0-100 stress score from HR and HRV data

export function calculateStressScore(hr, hrv) {
  // Normalize HR: 60-100 range -> 0-1
  const hrNorm = Math.max(0, Math.min(1, (hr - 60) / 40));
  // Normalize HRV: 80-20 range -> 0-1 (lower HRV = higher stress)
  const hrvNorm = Math.max(0, Math.min(1, (80 - hrv) / 60));
  // Weighted combination
  const raw = hrNorm * 0.4 + hrvNorm * 0.6;
  return Math.round(raw * 100);
}

export function getStressLevel(score) {
  if (score <= 25) return { label: 'Calm', level: 'calm', color: '#00d4aa', emoji: '😌' };
  if (score <= 50) return { label: 'Mild Stress', level: 'mild', color: '#ffc107', emoji: '😐' };
  if (score <= 75) return { label: 'Moderate Stress', level: 'moderate', color: '#ff7043', emoji: '😟' };
  return { label: 'High Stress', level: 'high', color: '#ef4444', emoji: '😰' };
}

export function getStressColor(score) {
  if (score <= 25) return '#00d4aa';
  if (score <= 50) return '#ffc107';
  if (score <= 75) return '#ff7043';
  return '#ef4444';
}
