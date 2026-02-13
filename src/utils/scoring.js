const BASE_POINTS = 100;
const MAX_SPEED_BONUS = 50;
const STREAK_BONUS = 25;
const STREAK_THRESHOLD = 3;
const TIMER_DURATION = 12; // seconds

export function calculateScore(isCorrect, timeRemaining, streak) {
  if (!isCorrect) return { points: 0, breakdown: { base: 0, speed: 0, streak: 0 } };

  const base = BASE_POINTS;
  const speed = Math.round((timeRemaining / TIMER_DURATION) * MAX_SPEED_BONUS);
  const streakBonus = streak >= STREAK_THRESHOLD ? STREAK_BONUS : 0;
  const points = base + speed + streakBonus;

  return { points, breakdown: { base, speed, streak: streakBonus } };
}

export function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem('trivia-leaderboard') || '[]');
  } catch {
    return [];
  }
}

export function saveToLeaderboard(entry) {
  const board = getLeaderboard();
  board.push({ ...entry, date: new Date().toISOString() });
  board.sort((a, b) => b.score - a.score);
  const top = board.slice(0, 10);
  localStorage.setItem('trivia-leaderboard', JSON.stringify(top));
  return top;
}

export { TIMER_DURATION };
