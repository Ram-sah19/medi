import { Link } from 'react-router-dom';
import { Wind, BookOpen, Lightbulb } from 'lucide-react';

const actions = [
  { to: '/exercises', icon: Wind, label: 'Breathe', color: '#06b6d4', bg: 'rgba(6,182,212,0.15)' },
  { to: '/journal', icon: BookOpen, label: 'Journal', color: '#7c3aed', bg: 'rgba(124,58,237,0.15)' },
  { to: '/insights', icon: Lightbulb, label: 'Insights', color: '#00d4aa', bg: 'rgba(0,212,170,0.15)' },
];

export default function QuickActions() {
  return (
    <div className="glass-card">
      <h3 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px', fontWeight: 500 }}>
        Quick Actions
      </h3>
      <div className="quick-actions">
        {actions.map(({ to, icon: Icon, label, color, bg }) => (
          <Link key={to} to={to} className="quick-action-btn">
            <div className="icon-wrap" style={{ background: bg }}>
              <Icon size={22} color={color} />
            </div>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
