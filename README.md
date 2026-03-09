# Our Quality World — Date Night Game 🥂

A beautiful date night conversation game based on **Choice Theory** by William Glasser. Explore five basic human needs together through honest, warm conversation.

## The Five Needs

| Need               | Focus                                 |
| ------------------ | ------------------------------------- |
| ❤️ Love & Belonging | Connection, intimacy, feeling seen    |
| 🪁 Freedom          | Autonomy, choice, self-expression     |
| 🎉 Fun              | Joy, play, and laughter               |
| 🌱 Growth           | Achievement, contribution, capability |
| 🏠 Safety           | Security, stability, being cared for  |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Shared page header
│   │   ├── SetupScreen.jsx     # Name entry & mode selection
│   │   ├── GameScreen.jsx      # Main gameplay screen
│   │   ├── EndScreen.jsx       # Summary & reflections
│   │   ├── QuestionCard.jsx    # Individual question display
│   │   ├── NeedsBar.jsx        # Category indicator bar
│   │   ├── StatusBar.jsx       # Round & progress info
│   │   ├── TurnIndicator.jsx   # Whose turn it is
│   │   ├── Timer.jsx           # Countdown timer
│   │   └── ReflectionLog.jsx   # Saved reflections list
│   ├── data/
│   │   ├── questions.js        # All 31 conversation questions
│   │   ├── needs.js            # Need categories & colours
│   │   └── modes.js            # Game mode configurations
│   ├── hooks/
│   │   └── useTimer.js         # Timer logic hook
│   ├── utils/
│   │   └── pickQuestion.js     # Random question picker
│   ├── styles/
│   │   └── index.css           # Global styles
│   ├── App.jsx                 # Root component & game state
│   └── main.jsx                # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Game Modes

- **Quick Spark** — 5 rounds, 60s timer
- **Classic Night** — 8 rounds, 90s timer
- **Deep Dive** — 12 rounds, 2 min timer

## Deployment

Build for production with `npm run build`. The output in `dist/` can be deployed to any static host (Vercel, Netlify, GitHub Pages, etc.).

## License

Made with love for date nights everywhere.
