import { useState } from 'react';
import { exercises } from '../data/exercises';
import ExerciseCard from '../components/exercises/ExerciseCard';
import BreathingExercise from '../components/exercises/BreathingExercise';
import BodyScan from '../components/exercises/BodyScan';
import CBTExercise from '../components/exercises/CBTExercise';

export default function ExercisesPage() {
  const [activeExercise, setActiveExercise] = useState(null);

  if (activeExercise) {
    const ex = exercises.find(e => e.id === activeExercise);
    const onBack = () => setActiveExercise(null);

    if (ex.type === 'breathing') return <BreathingExercise exercise={ex} onBack={onBack} />;
    if (ex.type === 'body-scan') return <BodyScan exercise={ex} onBack={onBack} />;
    if (ex.type === 'cbt') return <CBTExercise exercise={ex} onBack={onBack} />;
  }

  return (
    <>
      <div className="page-header">
        <h2>Exercises</h2>
        <p>Guided breathing, body scan, and CBT-based relief techniques</p>
      </div>
      <div className="exercises-grid">
        {exercises.map(ex => (
          <ExerciseCard key={ex.id} exercise={ex} onClick={() => setActiveExercise(ex.id)} />
        ))}
      </div>
    </>
  );
}
