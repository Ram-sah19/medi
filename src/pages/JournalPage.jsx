import JournalEntry from '../components/journal/JournalEntry';
import JournalList from '../components/journal/JournalList';

export default function JournalPage() {
  return (
    <>
      <div className="page-header">
        <h2>Stress Journal</h2>
        <p>Track your thoughts, moods, and stress triggers</p>
      </div>
      <div className="journal-layout">
        <JournalEntry />
        <JournalList />
      </div>
    </>
  );
}
