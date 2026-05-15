const moods = ['😊', '😌', '😐', '😟', '😰', '😡'];

export default function MoodSelector({ selected, onSelect }) {
  return (
    <div className="mood-selector">
      {moods.map(mood => (
        <button
          key={mood}
          className={`mood-btn ${selected === mood ? 'selected' : ''}`}
          onClick={() => onSelect(mood)}
          type="button"
        >
          {mood}
        </button>
      ))}
    </div>
  );
}
