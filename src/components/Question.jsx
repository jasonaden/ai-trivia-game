import { useState } from 'react';

export default function Question({ question, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (idx) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
    const isCorrect = idx === question.correct;
    // Brief delay for visual feedback before advancing
    setTimeout(() => onAnswer(isCorrect), 1200);
  };

  const optionClass = (idx) => {
    if (!revealed) return selected === idx ? 'selected' : '';
    if (idx === question.correct) return 'correct';
    if (idx === selected) return 'incorrect';
    return 'dimmed';
  };

  return (
    <div className="question-card">
      <h2 className="question-text">{question.question}</h2>
      <div className="options">
        {question.options.map((opt, i) => (
          <button
            key={i}
            className={`option-btn ${optionClass(i)}`}
            onClick={() => handleSelect(i)}
            disabled={revealed}
          >
            <span className="option-letter">{String.fromCharCode(65 + i)}</span>
            <span className="option-text">{opt}</span>
          </button>
        ))}
      </div>
      {revealed && question.explanation && (
        <div className={`explanation ${selected === question.correct ? 'correct' : 'incorrect'}`}>
          {selected === question.correct ? '✅ ' : '❌ '}
          {question.explanation}
        </div>
      )}
    </div>
  );
}
