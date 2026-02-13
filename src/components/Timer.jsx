import { useEffect, useState } from 'react';

export default function Timer({ duration, onExpire, isPaused }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (isPaused || timeLeft <= 0) {
      if (timeLeft <= 0) onExpire();
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => t - 0.1), 100);
    return () => clearInterval(id);
  }, [isPaused, timeLeft <= 0]);

  const pct = (timeLeft / duration) * 100;
  const urgent = timeLeft <= 3;
  const display = Math.ceil(timeLeft);

  return (
    <div className={`timer ${urgent ? 'urgent' : ''}`}>
      <div className="timer-bar">
        <div className="timer-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="timer-text">{display}s</span>
    </div>
  );
}

// Expose timeLeft for scoring via ref pattern
export function useTimer(duration) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [paused, setPaused] = useState(false);

  useEffect(() => { setTimeLeft(duration); setPaused(false); }, [duration]);

  useEffect(() => {
    if (paused || timeLeft <= 0) return;
    const id = setInterval(() => setTimeLeft((t) => Math.max(0, t - 0.1)), 100);
    return () => clearInterval(id);
  }, [paused, timeLeft <= 0]);

  return { timeLeft, paused, setPaused, reset: (d) => { setTimeLeft(d); setPaused(false); } };
}
