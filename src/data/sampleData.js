// Generates 7 days of sample stress/HR/HRV data for charts

function generateDayData(date, baseStress) {
  const hours = [];
  for (let h = 0; h < 24; h++) {
    const variance = Math.sin(h * 0.5) * 15 + (Math.random() - 0.5) * 20;
    const stress = Math.max(5, Math.min(95, baseStress + variance));
    const hr = 60 + stress * 0.5 + (Math.random() - 0.5) * 10;
    const hrv = 80 - stress * 0.5 + (Math.random() - 0.5) * 10;
    hours.push({
      hour: h,
      stress: Math.round(stress),
      hr: Math.round(hr),
      hrv: Math.round(Math.max(15, hrv)),
      timestamp: new Date(date.getFullYear(), date.getMonth(), date.getDate(), h).toISOString(),
    });
  }
  return hours;
}

export function generateWeekData() {
  const days = [];
  const baseStresses = [35, 52, 28, 65, 42, 30, 38];
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const hourly = generateDayData(date, baseStresses[6 - i]);
    const avgStress = Math.round(hourly.reduce((s, h) => s + h.stress, 0) / hourly.length);
    const avgHr = Math.round(hourly.reduce((s, h) => s + h.hr, 0) / hourly.length);
    const avgHrv = Math.round(hourly.reduce((s, h) => s + h.hrv, 0) / hourly.length);

    days.push({
      date: date.toISOString().split('T')[0],
      dayName: dayNames[6 - i],
      avgStress,
      avgHr,
      avgHrv,
      maxStress: Math.max(...hourly.map(h => h.stress)),
      minStress: Math.min(...hourly.map(h => h.stress)),
      hourly,
    });
  }
  return days;
}

export function generateMonthData() {
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const base = 30 + Math.random() * 40;
    days.push({
      date: date.toISOString().split('T')[0],
      label: `${date.getMonth() + 1}/${date.getDate()}`,
      avgStress: Math.round(base),
      avgHr: Math.round(65 + base * 0.4),
      avgHrv: Math.round(70 - base * 0.4),
    });
  }
  return days;
}

export const sampleJournalEntries = [
  {
    id: '1',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    mood: '😟',
    stressLevel: 7,
    text: 'Had a really stressful meeting at work today. Deadlines are piling up and I feel overwhelmed.',
    tags: ['work', 'deadlines'],
  },
  {
    id: '2',
    date: new Date(Date.now() - 86400000).toISOString(),
    mood: '😊',
    stressLevel: 3,
    text: 'Morning yoga session helped a lot. Feeling much calmer after the breathing exercises.',
    tags: ['exercise', 'self-care'],
  },
  {
    id: '3',
    date: new Date().toISOString(),
    mood: '😐',
    stressLevel: 5,
    text: 'Regular day. Some tension from a difficult conversation but managed to stay composed.',
    tags: ['relationships', 'work'],
  },
];
