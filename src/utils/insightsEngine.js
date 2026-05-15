// AI-style insight generation from stress and journal data

export function generateWeeklyInsights(weekData, journalEntries) {
  const avgStress = Math.round(weekData.reduce((s, d) => s + d.avgStress, 0) / weekData.length);
  const avgHr = Math.round(weekData.reduce((s, d) => s + d.avgHr, 0) / weekData.length);
  const avgHrv = Math.round(weekData.reduce((s, d) => s + d.avgHrv, 0) / weekData.length);

  const mostStressfulDay = [...weekData].sort((a, b) => b.avgStress - a.avgStress)[0];
  const calmestDay = [...weekData].sort((a, b) => a.avgStress - b.avgStress)[0];

  // Count tags from journal
  const tagCounts = {};
  journalEntries.forEach(entry => {
    (entry.tags || []).forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  const topTriggers = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([tag, count]) => ({ tag, count }));

  // Mood distribution
  const moodCounts = {};
  journalEntries.forEach(entry => {
    moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
  });

  // Generate tips based on data
  const tips = [];
  if (avgStress > 50) {
    tips.push('Your average stress is elevated this week. Consider scheduling regular breathing exercises — even 5 minutes twice daily can reduce cortisol by up to 25%.');
  }
  if (avgHrv < 40) {
    tips.push('Your HRV is on the lower side, indicating reduced recovery capacity. Prioritize sleep quality — aim for 7-8 hours and avoid screens 30 minutes before bed.');
  }
  if (tagCounts['work'] > 1) {
    tips.push('Work appears frequently in your journal. Try the "boundary setting" technique: define a clear end-of-work ritual to mentally transition out of work mode.');
  }
  if (avgStress <= 35) {
    tips.push("Great week! Your stress levels are well managed. Keep up your current routines — they're clearly working for you.");
  }
  if (tips.length === 0) {
    tips.push('Stay consistent with your stress management practices. Regular check-ins with yourself help build long-term resilience.');
  }

  // Comparison (simulated previous week)
  const prevWeekAvg = avgStress + Math.round((Math.random() - 0.5) * 20);
  const changePercent = Math.round(((avgStress - prevWeekAvg) / prevWeekAvg) * 100);

  return {
    avgStress,
    avgHr,
    avgHrv,
    mostStressfulDay,
    calmestDay,
    topTriggers,
    moodDistribution: moodCounts,
    tips,
    changePercent,
    prevWeekAvg,
    totalEntries: journalEntries.length,
  };
}
