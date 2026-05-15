import { NavLink } from 'react-router-dom';
import { Activity, BarChart3, Wind, BookOpen, Lightbulb } from 'lucide-react';

const navItems = [
  { to: '/', icon: Activity, label: 'Dashboard' },
  { to: '/trends', icon: BarChart3, label: 'Trends' },
  { to: '/exercises', icon: Wind, label: 'Exercises' },
  { to: '/journal', icon: BookOpen, label: 'Journal' },
  { to: '/insights', icon: Lightbulb, label: 'Insights' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Activity size={22} color="#fff" />
        </div>
        <h1>StressWatch</h1>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div style={{ padding: '16px', borderTop: '1px solid var(--border-glass)', marginTop: 'auto' }}>
        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>AI Stress Monitor v1.0</p>
      </div>
    </aside>
  );
}
