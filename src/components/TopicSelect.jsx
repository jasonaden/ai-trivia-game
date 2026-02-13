import { useState } from 'react';

const PRESETS = [
  { label: '🎬 90s Movies', value: '90s Movies' },
  { label: '🧪 Chemistry', value: 'Chemistry' },
  { label: '🌐 Memes & Internet Culture', value: 'Memes and Internet Culture' },
  { label: '🌍 World Geography', value: 'World Geography' },
  { label: '🎮 Video Games', value: 'Video Games' },
  { label: '⚽ Sports Trivia', value: 'Sports Trivia' },
  { label: '🎵 Music History', value: 'Music History' },
  { label: '🔬 Science & Nature', value: 'Science and Nature' },
];

export default function TopicSelect({ onSelect }) {
  const [custom, setCustom] = useState('');

  return (
    <div className="topic-select">
      <h1 className="title">🎯 AI Trivia Game</h1>
      <p className="subtitle">Pick a topic and test your knowledge!</p>

      <div className="preset-grid">
        {PRESETS.map((t) => (
          <button key={t.value} className="preset-btn" onClick={() => onSelect(t.value)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="custom-topic">
        <input
          type="text"
          placeholder="Or enter any topic..."
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && custom.trim() && onSelect(custom.trim())}
        />
        <button
          className="go-btn"
          disabled={!custom.trim()}
          onClick={() => onSelect(custom.trim())}
        >
          Go →
        </button>
      </div>
    </div>
  );
}
