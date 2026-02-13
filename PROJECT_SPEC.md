# AI Trivia Game - Project Spec

**Build tonight for high school students (Project #3 - FINAL)**

## Core Concept

AI-powered trivia game where questions are generated on any topic. Play solo or compete with friends. Visual scoreboard, timed rounds, infinite replayability.

## Features (MVP)

### 1. Topic Selection
- Choose from preset topics OR enter custom topic
- **Preset topics:**
  - 90s Movies
  - Chemistry  
  - Memes & Internet Culture
  - World Geography
  - Video Games
  - Sports Trivia
  - Music History
  - Science & Nature

### 2. Question Generation (AI)
- AI generates 5-10 questions per round
- Multiple choice (4 options)
- Varies difficulty automatically
- Uses Ollama (local LLM - llama3.2:latest)

### 3. Game Mechanics
- Timer per question (10-15 seconds)
- Points for correct answers
- Bonus for speed (faster = more points)
- Visual feedback (correct/incorrect)
- Progress bar showing questions completed

### 4. Scoreboard
- Track score during game
- Show correct/incorrect count
- Final score screen with percentage
- Leaderboard (local storage)

### 5. Multiplayer (Optional/Stretch)
- Pass-and-play mode (take turns)
- Compare scores at end
- Simple, no networking needed

## User Flow

```
1. Open app in browser
2. Select topic ("90s Movies")
3. Click "Start Game"
4. AI generates 10 questions
5. Question appears with timer
6. Click answer
7. Immediate feedback (✓ or ✗)
8. Next question
9. After 10 questions → final score
10. Option to play again or change topic
```

## UI Layout

```
┌─────────────────────────────────────────┐
│        🎯 AI TRIVIA GAME                │
├─────────────────────────────────────────┤
│  Topic: 90s Movies        Score: 850   │
│  Question 3/10            Time: 8s      │
├─────────────────────────────────────────┤
│                                         │
│  What year was The Matrix released?    │
│                                         │
│  [ A. 1997 ]                            │
│  [ B. 1998 ]                            │
│  [ C. 1999 ]  ← selected                │
│  [ D. 2000 ]                            │
│                                         │
├─────────────────────────────────────────┤
│  [Progress: ███████░░░]                │
└─────────────────────────────────────────┘
```

## Tech Stack

- **Frontend:** React (simple, component-based)
- **AI:** Ollama (local LLM for question generation)
- **Storage:** LocalStorage (leaderboard, game state)
- **Styling:** CSS (modern, colorful, mobile-friendly)
- **Build:** Vite (fast dev server, easy setup)

## Architecture

```
ai-trivia-game/
├── index.html
├── src/
│   ├── App.jsx           # Main app component
│   ├── components/
│   │   ├── TopicSelect.jsx
│   │   ├── Question.jsx
│   │   ├── Scoreboard.jsx
│   │   └── Timer.jsx
│   ├── api/
│   │   └── ollama.js     # Ollama API client
│   ├── utils/
│   │   └── scoring.js    # Score calculation
│   └── styles/
│       └── App.css
├── package.json
└── README.md
```

## Question Generation Prompt

```
Topic: {topic}
Difficulty: Medium

Generate 10 multiple-choice trivia questions about {topic}.
For each question:
- Question text
- 4 answer options (A, B, C, D)
- Correct answer (letter)
- Brief explanation

Format as JSON array:
[
  {
    "question": "...",
    "options": ["A", "B", "C", "D"],
    "correct": "C",
    "explanation": "..."
  },
  ...
]

Make questions engaging and appropriate for high school students.
Vary difficulty across questions.
```

## Scoring System

- **Base points per correct answer:** 100
- **Speed bonus:** Up to 50 extra points (faster = more)
- **Streak bonus:** +25 for 3+ correct in a row
- **Maximum per question:** 175 points
- **Perfect game (10/10, all fast):** ~1,500 points

## Success Criteria

- Student can start a game in < 10 seconds
- Questions are relevant and appropriate
- Timer creates urgency without stress
- Visual feedback is clear and immediate
- Leaderboard motivates replayability
- Works on any modern browser (no install)
- Mobile-friendly (phone/tablet)

## Why High Schoolers Will Love It

- **Social** - compare scores with friends
- **Competitive** - beat your own high score
- **Infinite variety** - any topic imaginable
- **Fast-paced** - quick rounds, instant feedback
- **Bragging rights** - leaderboard shows top scores
- **Actually fun** - not just educational

## Portfolio Completion

- **Project #1:** AI Debate Simulator (solo, cerebral, watch-mode)
- **Project #2:** Beat Maker (solo, creative, create-mode)
- **Project #3:** AI Trivia Game (multiplayer, competitive, play-mode)

**Complete suite** - text → audio → game / logic → creative → social

---

**Build time estimate:** 4-5 hours  
**Deployment:** GitHub Pages (static React app)  
**Totally different from Projects #1 and #2:** Game vs. tool, competitive vs. solo, visual/interactive vs. passive/creative
