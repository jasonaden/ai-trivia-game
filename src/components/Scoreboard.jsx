import { getLeaderboard } from '../utils/scoring';

export default function Scoreboard({ results, topic, score, onPlayAgain, onChangeTopic }) {
  const total = results.length;
  const correct = results.filter((r) => r.correct).length;
  const pct = Math.round((correct / total) * 100);
  const leaderboard = getLeaderboard();

  const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '👍' : '💪';

  return (
    <div className="scoreboard">
      <div className="results-card">
        <div className="big-emoji">{emoji}</div>
        <h1 className="final-score">{score}</h1>
        <p className="score-label">points</p>
        <div className="stats-row">
          <div className="stat">
            <span className="stat-num">{correct}</span>
            <span className="stat-label">Correct</span>
          </div>
          <div className="stat">
            <span className="stat-num">{total - correct}</span>
            <span className="stat-label">Wrong</span>
          </div>
          <div className="stat">
            <span className="stat-num">{pct}%</span>
            <span className="stat-label">Accuracy</span>
          </div>
        </div>
        <p className="topic-label">Topic: {topic}</p>
      </div>

      {leaderboard.length > 0 && (
        <div className="leaderboard">
          <h3>🏅 Leaderboard</h3>
          <div className="lb-list">
            {leaderboard.map((entry, i) => (
              <div key={i} className={`lb-entry ${entry.score === score && entry.topic === topic ? 'current' : ''}`}>
                <span className="lb-rank">#{i + 1}</span>
                <span className="lb-topic">{entry.topic}</span>
                <span className="lb-score">{entry.score}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="action-btns">
        <button className="btn-primary" onClick={onPlayAgain}>Play Again</button>
        <button className="btn-secondary" onClick={onChangeTopic}>Change Topic</button>
      </div>
    </div>
  );
}
