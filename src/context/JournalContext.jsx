import { createContext, useContext, useState, useEffect } from 'react';
import { sampleJournalEntries } from '../data/sampleData';

const JournalContext = createContext(null);

const STORAGE_KEY = 'stresswatch_journal';

function loadEntries() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : sampleJournalEntries;
  } catch {
    return sampleJournalEntries;
  }
}

export function JournalProvider({ children }) {
  const [entries, setEntries] = useState(loadEntries);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry) => {
    const newEntry = {
      ...entry,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    setEntries(prev => [newEntry, ...prev]);
  };

  const deleteEntry = (id) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  return (
    <JournalContext.Provider value={{ entries, addEntry, deleteEntry }}>
      {children}
    </JournalContext.Provider>
  );
}

export function useJournal() {
  const ctx = useContext(JournalContext);
  if (!ctx) throw new Error('useJournal must be used within JournalProvider');
  return ctx;
}
