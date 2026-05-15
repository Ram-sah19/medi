import { useRef, useEffect, useState } from 'react';
import { Chart, registerables } from 'chart.js';
import { useStress } from '../../context/StressContext';

Chart.register(...registerables);

export default function TrendCharts() {
  const [view, setView] = useState('week');
  const stressChartRef = useRef(null);
  const stressCanvasRef = useRef(null);
  const hrvChartRef = useRef(null);
  const hrvCanvasRef = useRef(null);
  const { weekData, monthData } = useStress();

  const data = view === 'week' ? weekData : monthData;
  const labels = view === 'week' ? data.map(d => d.dayName) : data.map(d => d.label);

  useEffect(() => {
    // Stress chart
    if (stressChartRef.current) stressChartRef.current.destroy();
    const ctx1 = stressCanvasRef.current.getContext('2d');
    const g1 = ctx1.createLinearGradient(0, 0, 0, 220);
    g1.addColorStop(0, 'rgba(124,58,237,0.3)');
    g1.addColorStop(1, 'rgba(124,58,237,0)');

    stressChartRef.current = new Chart(ctx1, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Stress Score',
          data: data.map(d => d.avgStress),
          borderColor: '#7c3aed',
          backgroundColor: g1,
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointBackgroundColor: '#7c3aed',
          pointRadius: 4,
          pointHoverRadius: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(17,22,56,0.95)',
            borderColor: 'rgba(124,58,237,0.3)',
            borderWidth: 1,
            titleColor: '#f0f0ff',
            bodyColor: '#8b8fae',
            padding: 12,
            cornerRadius: 10,
          },
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5a5e7e', font: { size: 11 } } },
          y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5a5e7e', font: { size: 11 } } },
        },
      },
    });

    // HRV chart
    if (hrvChartRef.current) hrvChartRef.current.destroy();
    const ctx2 = hrvCanvasRef.current.getContext('2d');

    hrvChartRef.current = new Chart(ctx2, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'HRV (ms)',
          data: data.map(d => d.avgHrv),
          backgroundColor: 'rgba(6,182,212,0.5)',
          borderColor: '#06b6d4',
          borderWidth: 1,
          borderRadius: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(17,22,56,0.95)',
            borderColor: 'rgba(6,182,212,0.3)',
            borderWidth: 1,
            titleColor: '#f0f0ff',
            bodyColor: '#8b8fae',
            padding: 12,
            cornerRadius: 10,
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5e7e', font: { size: 11 } } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5a5e7e', font: { size: 11 } } },
        },
      },
    });

    return () => {
      if (stressChartRef.current) stressChartRef.current.destroy();
      if (hrvChartRef.current) hrvChartRef.current.destroy();
    };
  }, [view, data, labels]);

  return (
    <>
      <div className="chart-tabs">
        {['week', 'month'].map(v => (
          <button key={v} className={`chart-tab ${view === v ? 'active' : ''}`} onClick={() => setView(v)}>
            {v === 'week' ? 'Weekly' : 'Monthly'}
          </button>
        ))}
      </div>

      <div className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '16px' }}>Stress Score Trend</h3>
        <div className="chart-container">
          <canvas ref={stressCanvasRef} />
        </div>
      </div>

      <div className="glass-card">
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '16px' }}>HRV Trend</h3>
        <div className="chart-container">
          <canvas ref={hrvCanvasRef} />
        </div>
      </div>
    </>
  );
}
