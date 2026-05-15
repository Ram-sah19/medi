import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import MoodSelector from './MoodSelector';
import { useJournal } from '../../context/JournalContext';

const allTags = ['work', 'health', 'relationships', 'finances', 'self-care', 'exercise', 'sleep', 'deadlines', 'social'];

export default function JournalEntry() {
  const { addEntry } = useJournal();
  const [mood, setMood] = useState('');
  const [stressLevel, setStressLevel] = useState(5);
  const [text, setText] = useState('');
  const [tags, setTags] = useState([]);

  const toggleTag = (tag) => {
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleSubmit = () => {
    if (!mood || !text.trim()) return;
    addEntry({ mood, stressLevel, text, tags });
    setMood('');
    setStressLevel(5);
    setText('');
    setTags([]);
  };

  return (
    <div className="glass-card">
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>New Entry</h3>

      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>How are you feeling?</label>
      <MoodSelector selected={mood} onSelect={setMood} />

      <div className="stress-slider-wrap">
        <label>Stress Level: {stressLevel}/10</label>
        <input
          type="range"
          min="1"
          max="10"
          value={stressLevel}
          onChange={e => setStressLevel(Number(e.target.value))}
          className="stress-slider"
        />
      </div>

      <textarea
        className="journal-textarea"
        placeholder="What's on your mind? Describe the situation, your thoughts, and how you feel..."
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', display: 'block' }}>Tags</label>
      <div className="tag-selector">
        {allTags.map(tag => (
          <button key={tag} className={`tag-btn ${tags.includes(tag) ? 'selected' : ''}`} onClick={() => toggleTag(tag)}>
            {tag}
          </button>
        ))}
      </div>

      <button className="btn btn-primary" onClick={handleSubmit} style={{ marginTop: '16px', width: '100%', justifyContent: 'center' }}
        disabled={!mood || !text.trim()}>
        <PlusCircle size={18} /> Save Entry
      </button>
    </div>
  );
}
