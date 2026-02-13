# AI Trivia Game

AI-powered trivia with infinite question generation using local LLMs.

## Features

- **8 Preset Topics** - 90s Movies, Space, Memes, Chemistry, World Geography, Video Games, Ancient History, Music Theory
- **Custom Topics** - Generate trivia on any subject
- **Difficulty Progression** - Mix of easy/medium/hard questions
- **Speed Scoring** - Answer faster for bonus points
- **Streak System** - 🔥 fire badge at 3+ consecutive correct answers
- **Leaderboard** - Top 10 scores saved locally
- **Timer Pressure** - 12 seconds per question with visual countdown

## Tech Stack

- React 18 + Vite
- Ollama (llama3.2:latest)
- LocalStorage for leaderboard persistence

## Setup

1. **Install Ollama**:
   ```bash
   brew install ollama
   brew services start ollama
   ollama pull llama3.2:latest
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**: http://localhost:5173

## How It Works

1. Select a preset topic or enter your own
2. AI generates 10 questions with varying difficulty
3. Answer within 12 seconds per question
4. Earn points based on speed and accuracy
5. Build streaks for bonus points
6. See your final score and leaderboard ranking

## Scoring

- **Base**: 100 points per correct answer
- **Speed Bonus**: Up to +50 points (faster = more points)
- **Streak Bonus**: +25 points at 3+ consecutive correct answers

## Browser Testing

Open `index.html` in a browser after running `npm run dev`. Test:
- Topic selection (preset + custom)
- Question generation (should see 10 questions)
- Answer selection (green for correct, red for incorrect)
- Timer countdown (12s → 0, visual bar decreases)
- Scoring (speed + streak bonuses)
- Leaderboard (top 10 saved)

Built in one night as part of a high school project portfolio.
