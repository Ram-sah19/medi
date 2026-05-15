import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { useStress } from '../../context/StressContext';

Chart.register(...registerables);

export default function MiniTimeline() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const { history } = useStress();

  useEffect(() => {
    if (!canvasRef.current) return;

    const labels = history.map((_, i) => i);
    const data = history.map(h => h.stress);

    if (chartRef.current) {
      chartRef.current.data.labels = labels;
      chartRef.current.data.datasets[0].data = data;
      chartRef.current.update('none');
      return;
    }

    const ctx = canvasRef.current.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 180);
    gradient.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
    gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          data,
          borderColor: '#7c3aed',
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { display: false },
          y: { display: false, min: 0, max: 100 },
        },
        animation: false,
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [history]);

  return (
    <div className="glass-card span-3">
      <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px', fontWeight: 500 }}>
        Stress Timeline (Live)
      </h3>
      <div style={{ height: '160px' }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
