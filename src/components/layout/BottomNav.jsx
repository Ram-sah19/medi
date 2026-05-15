import { NavLink } from 'react-router-dom';
import { Activity, BarChart3, Wind, BookOpen, Lightbulb } from 'lucide-react';

const navItems = [
  { to: '/', icon: Activity, label: 'Home' },
  { to: '/trends', icon: BarChart3, label: 'Trends' },
  { to: '/exercises', icon: Wind, label: 'Breathe' },
  { to: '/journal', icon: BookOpen, label: 'Journal' },
  { to: '/insights', icon: Lightbulb, label: 'Insights' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-items">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={22} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
