import { Clock, BarChart2 } from 'lucide-react';

export default function ExerciseCard({ exercise, onClick }) {
  return (
    <div className="glass-card exercise-card" onClick={onClick}>
      <div className="exercise-icon" style={{ background: `${exercise.color}20` }}>
        {exercise.icon}
      </div>
      <h3>{exercise.title}</h3>
      <p>{exercise.description}</p>
      <div className="exercise-meta">
        <span><Clock size={14} /> {exercise.duration}</span>
        <span><BarChart2 size={14} /> {exercise.difficulty}</span>
      </div>
    </div>
  );
}
