import { useState, useCallback } from 'react';
import TopicSelect from './components/TopicSelect';
import Question from './components/Question';
import Scoreboard from './components/Scoreboard';
import { useTimer } from './components/Timer';
import { generateQuestions } from './api/ollama';
import { calculateScore, saveToLeaderboard, TIMER_DURATION } from './utils/scoring';

// Game states: 'select' | 'loading' | 'playing' | 'results'

export default function App() {
  const [screen, setScreen] = useState('select');
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [questionKey, setQuestionKey] = useState(0);

  const timer = useTimer(TIMER_DURATION);

  const startGame = useCallback(async (selectedTopic) => {
    setTopic(selectedTopic);
    setScreen('loading');
    setError(null);
    try {
      const qs = await generateQuestions(selectedTopic);
      setQuestions(qs);
      setCurrentIdx(0);
      setScore(0);
      setStreak(0);
      setResults([]);
      setQuestionKey((k) => k + 1);
      timer.reset(TIMER_DURATION);
      setScreen('playing');
    } catch (err) {
      setError('Failed to generate questions. Is Ollama running?');
      setScreen('select');
    }
  }, []);

  const handleAnswer = useCallback((isCorrect) => {
    timer.setPaused(true);
    const newStreak = isCorrect ? streak + 1 : 0;
    const { points } = calculateScore(isCorrect, timer.timeLeft, streak);

    setStreak(newStreak);
    setScore((s) => s + points);
    setResults((r) => [...r, { correct: isCorrect, points, questionIdx: currentIdx }]);

    setTimeout(() => {
      if (currentIdx + 1 >= questions.length) {
        const finalScore = score + points;
        saveToLeaderboard({ topic, score: finalScore, correct: results.filter(r => r.correct).length + (isCorrect ? 1 : 0), total: questions.length });
        setScore(finalScore);
        setScreen('results');
      } else {
        setCurrentIdx((i) => i + 1);
        setQuestionKey((k) => k + 1);
        timer.reset(TIMER_DURATION);
      }
    }, 300);
  }, [currentIdx, questions.length, streak, timer.timeLeft, score, results, topic]);

  const handleTimeUp = useCallback(() => {
    handleAnswer(false);
  }, [handleAnswer]);

  const pct = (timer.timeLeft / TIMER_DURATION) * 100;
  const urgent = timer.timeLeft <= 3;

  return (
    <div className="app">
      {screen === 'select' && (
        <>
          <TopicSelect onSelect={startGame} />
          {error && <div className="error-msg">{error}</div>}
        </>
      )}

      {screen === 'loading' && (
        <div className="loading">
          <div className="spinner" />
          <h2>Generating questions about {topic}...</h2>
          <p>AI is thinking 🤔</p>
        </div>
      )}

      {screen === 'playing' && questions[currentIdx] && (
        <div className="game-screen">
          <div className="game-header">
            <div className="header-left">
              <span className="topic-badge">{topic}</span>
              <span className="progress">Q {currentIdx + 1}/{questions.length}</span>
            </div>
            <div className="header-right">
              <span className="score-display">🏆 {score}</span>
              {streak >= 3 && <span className="streak-badge">🔥 {streak}</span>}
            </div>
          </div>

          <div className={`timer ${urgent ? 'urgent' : ''}`}>
            <div className="timer-bar">
              <div className="timer-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="timer-text">{Math.ceil(timer.timeLeft)}s</span>
          </div>

          <div className="progress-dots">
            {questions.map((_, i) => (
              <div key={i} className={`dot ${i < currentIdx ? (results[i]?.correct ? 'correct' : 'incorrect') : i === currentIdx ? 'active' : ''}`} />
            ))}
          </div>

          <Question key={questionKey} question={questions[currentIdx]} onAnswer={handleAnswer} />
        </div>
      )}

      {screen === 'results' && (
        <Scoreboard
          results={results}
          topic={topic}
          score={score}
          onPlayAgain={() => startGame(topic)}
          onChangeTopic={() => setScreen('select')}
        />
      )}
    </div>
  );
}
