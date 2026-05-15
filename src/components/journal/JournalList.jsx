import { Trash2 } from 'lucide-react';
import { useJournal } from '../../context/JournalContext';

export default function JournalList() {
  const { entries, deleteEntry } = useJournal();

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  if (entries.length === 0) {
    return (
      <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No journal entries yet. Start writing!</p>
      </div>
    );
  }

  return (
    <div className="glass-card" style={{ padding: '8px 0' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 600, padding: '16px 24px 8px' }}>Recent Entries</h3>
      {entries.map(entry => (
        <div key={entry.id} className="journal-entry-item" style={{ padding: '16px 24px' }}>
          <div className="journal-entry-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="journal-entry-mood">{entry.mood}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Stress: {entry.stressLevel}/10</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="journal-entry-date">{formatDate(entry.date)}</span>
              <button onClick={() => deleteEntry(entry.id)} className="btn btn-danger" style={{ padding: '6px 8px' }}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
          <p className="journal-entry-text">{entry.text}</p>
          {entry.tags?.length > 0 && (
            <div className="journal-entry-tags">
              {entry.tags.map(tag => <span key={tag} className="journal-entry-tag">{tag}</span>)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
