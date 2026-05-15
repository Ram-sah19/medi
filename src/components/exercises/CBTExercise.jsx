import { useState } from 'react';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function CBTExercise({ exercise, onBack }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (idx, value) => {
    setAnswers(prev => ({ ...prev, [idx]: value }));
  };

  const handleSubmit = () => setSubmitted(true);
  const allFilled = exercise.steps.every((_, i) => answers[i]?.trim());

  if (submitted) {
    return (
      <div>
        <button className="back-btn" onClick={onBack}><ArrowLeft size={18} /> Back to Exercises</button>
        <div className="cbt-screen" style={{ textAlign: 'center', paddingTop: '60px' }}>
          <CheckCircle size={64} color="#00d4aa" style={{ marginBottom: '20px' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px' }}>Thought Reframed!</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 24px' }}>
            Great job challenging your negative thought pattern. Remember, thoughts are not facts —
            you have the power to choose how you interpret situations.
          </p>
          <div className="glass-card" style={{ textAlign: 'left', marginBottom: '20px' }}>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Your Reframed Thought:</h4>
            <p style={{ fontSize: '1rem', lineHeight: 1.6 }}>{answers[exercise.steps.length - 1]}</p>
          </div>
          <button className="btn btn-primary" onClick={onBack}>Done</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <button className="back-btn" onClick={onBack}><ArrowLeft size={18} /> Back to Exercises</button>
      <div className="cbt-screen">
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>{exercise.title}</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          Work through each step to identify and challenge unhelpful thought patterns.
        </p>
        {exercise.steps.map((step, i) => (
          <div key={i} className="cbt-step">
            <label>{i + 1}. {step.label}</label>
            <textarea
              placeholder={step.placeholder}
              value={answers[i] || ''}
              onChange={e => handleChange(i, e.target.value)}
            />
          </div>
        ))}
        <button className="btn btn-primary" onClick={handleSubmit} disabled={!allFilled}
          style={{ opacity: allFilled ? 1 : 0.5, marginTop: '12px' }}>
          Complete Reframing
        </button>
      </div>
    </div>
  );
}
