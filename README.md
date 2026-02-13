# 🎯 AI Trivia Game

Test your knowledge on any topic. AI generates infinite questions, you race against the clock.

Built for high school students who love trivia and friendly competition.

![Demo](https://via.placeholder.com/800x400?text=AI+Trivia+Game+Demo)

## ✨ Features

- **AI-powered questions** - infinite variety on any topic
- **8 preset topics** - 90s Movies, Chemistry, Memes, Geography, and more
- **Custom topics** - type anything you want
- **Timed rounds** - 15 seconds per question
- **Scoring system** - points for correctness + speed bonus
- **Visual feedback** - instant ✓ or ✗ for each answer
- **Leaderboard** - track your best scores
- **Mobile-friendly** - play on phone or tablet

## 🚀 Quick Start

### Prerequisites

1. **Install Ollama** (local AI runtime)
   ```bash
   # macOS
   brew install ollama
   
   # Start Ollama service
   brew services start ollama
   ```

2. **Pull the AI model**
   ```bash
   ollama pull llama3.2:latest
   ```

### Run the Game

```bash
# Clone the repo
git clone https://github.com/yourusername/ai-trivia-game.git
cd ai-trivia-game

# Install dependencies
npm install

# Start dev server
npm run dev

# Open browser to localhost:5173
```

## 🎮 How to Play

1. **Choose a topic** from presets or enter your own
2. **Click "Start Game"** - AI generates 10 questions (takes ~10 seconds)
3. **Read the question** and timer starts (15 seconds)
4. **Click your answer** - instant feedback
5. **Earn points** for correct answers + speed bonus
6. **Complete 10 questions** - see your final score
7. **Check leaderboard** - compare with your past games
8. **Play again** - try a different topic or beat your score

## 📊 Scoring

- **Correct answer:** 100 points
- **Speed bonus:** Up to 50 extra points (faster = more)
- **Streak bonus:** +25 points for 3+ correct in a row
- **Maximum per question:** 175 points
- **Perfect game:** ~1,500 points (10/10, all fast)

## 🎨 Preset Topics

- **90s Movies** - Test your knowledge of classic films
- **Chemistry** - Elements, reactions, periodic table
- **Memes & Internet Culture** - Know your memes
- **World Geography** - Countries, capitals, landmarks
- **Video Games** - Gaming history and trivia
- **Sports Trivia** - Athletes, records, championships
- **Music History** - Artists, albums, eras
- **Science & Nature** - Biology, physics, animals, plants

Or **create your own** - "Star Wars lore," "Taylor Swift songs," "My school's history," anything!

## 🛠️ Tech Stack

- **Frontend:** React + Vite
- **AI:** Ollama (local LLM - llama3.2:latest)
- **Styling:** CSS (modern, colorful, responsive)
- **Storage:** LocalStorage (leaderboard persistence)

## 🎯 For Teachers

Great for:
- **Review sessions** - make studying fun
- **Group competitions** - class tournaments
- **Custom learning** - create topic-specific quizzes
- **Brain breaks** - quick 5-minute rounds

## 💡 Tips for High Scores

1. **Read quickly** - timer starts immediately
2. **Trust your gut** - first instinct is often right
3. **Learn from explanations** - read why answers are correct
4. **Try familiar topics** - easier questions = higher scores
5. **Play again** - different questions each time

## 🏗️ How It Works

1. **Topic input** - You choose or enter a topic
2. **AI generation** - Ollama generates 10 questions with 4 options each
3. **Game loop** - Timer → Answer → Feedback → Next
4. **Scoring calculation** - Base points + speed bonus + streak bonus
5. **Leaderboard** - Top scores saved to browser LocalStorage

## 📂 Project Structure

```
ai-trivia-game/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx           # Main app, game state
    ├── main.jsx          # React entry point
    ├── api/
    │   └── ollama.js     # AI question generation
    ├── components/
    │   ├── TopicSelect.jsx
    │   ├── Question.jsx
    │   ├── Timer.jsx
    │   └── Scoreboard.jsx
    ├── utils/
    │   └── scoring.js    # Score calculation logic
    └── styles/
        └── App.css       # All styling
```

## 🔮 Future Ideas

- [ ] Multiplayer mode (real-time competition)
- [ ] Difficulty levels (Easy/Medium/Hard)
- [ ] Question categories (multiple choice, true/false, fill-in)
- [ ] Achievements system
- [ ] Share scores on social media
- [ ] Save favorite topics
- [ ] AI explains wrong answers
- [ ] Voice mode (ask questions aloud)

## 🤝 Contributing

Built in one night as part of a high school demo project suite. PRs welcome!

Ideas for improvements:
- More preset topics
- Better question variety
- Improved UI/UX
- Sound effects
- Animations

## 📜 License

MIT

## 🙏 Credits

Built by Nix Tanaka  
Product direction by Riley Chase  
For high school students who love trivia and friendly competition 🎓

---

**Have fun! Learn something new. Beat your friends' scores. Create ridiculous topics and see what AI comes up with.**

Pairs perfectly with:
- [AI Debate Simulator](https://github.com/jasonaden/ai-debate-simulator) - Watch AIs debate any topic
- [Beat Maker](https://github.com/jasonaden/beat-maker) - Create drum beats in your browser
