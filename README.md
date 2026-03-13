# Habits — Minimal Habit Tracker

A clean, modern habit tracking app built with React + Vite. Track your daily habits, visualize progress with charts, and monitor streaks — all in a distraction-free interface.

![Habit Tracker](./src/assets/Screenshot1.png)
![Habit Tracker](./src/assets/Screenshot2.png)

---

## Preview

| Week View | Statistics |
|-----------|------------|
| Track completions across the week in a clean grid | Bar charts, trend lines, and streak cards |

---

## Features

- **Week View** — Check off habits for each day of the week
- **Statistics** — Daily completion bar chart, 4-week trend area chart, per-habit performance, and streak cards
- **Sidebar navigation** — Habits list with live completion indicators
- **KPI Strip** — At-a-glance today's progress, completion count, and active streaks
- **Add / Delete habits** — Modal form with name and category
- **Future dates disabled** — Can't accidentally check tomorrow

---

## Tech Stack

- [React 19](https://react.dev/) with Vite
- [Recharts](https://recharts.org/) for data visualization
- [Figtree](https://fonts.google.com/specimen/Figtree) via Google Fonts
- CSS-in-JS (inline styles + global `<style>` tag — no CSS framework)

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/habit-tracker.git
cd habit-tracker

# Install dependencies
npm install
npm install recharts

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── constants.js                  # Shared constants, colors, seed data, helpers
├── App.jsx                       # Root — renders HabitTracker
└── components/
    ├── HabitTracker.jsx          # Root component — owns all state
    ├── Sidebar.jsx               # Logo, navigation, habits list
    ├── KpiStrip.jsx              # Today's KPI cards (3-column)
    ├── WeekView.jsx              # Weekly grid with check cells
    ├── Statistics.jsx            # Charts page + streak cards
    ├── AddHabitModal.jsx         # Add habit modal form
    └── charts/
        ├── ChartTip.jsx          # Shared Recharts tooltip
        ├── DailyBar.jsx          # Daily completions bar chart
        ├── TrendArea.jsx         # 4-week completion rate area chart
        └── HabitBar.jsx          # Per-habit horizontal bar chart
```

### State Architecture

All application state lives in `HabitTracker.jsx` and flows down via props:

```
HabitTracker (state owner)
├── logs        — { "habitId_dateKey": boolean }
├── habits      — [{ id, name, category }]
├── tab         — "week" | "stats"
└── modal       — boolean
```

`AddHabitModal` owns its own local UI state (`name`, `category`) since it's transient form data — not app state.

---

## Customization

### Change the accent color

Open `src/constants.js` and update `ACCENT`:

```js
export const ACCENT       = "#4F46E5"; // indigo — change this
export const ACCENT_LIGHT = "#EEF2FF"; // tint — update to match
```

### Change default habits

```js
export const SEED_HABITS = [
  { id: 1, name: "Morning Run",  category: "Health"      },
  { id: 2, name: "Read 30 min",  category: "Learning"    },
  { id: 3, name: "Meditate",     category: "Mindfulness" },
];
```

---

## Roadmap

- [ ] Persist data with `localStorage`
- [ ] Monthly calendar view
- [ ] Habit reordering (drag & drop)
- [ ] Export data as CSV
- [ ] Dark mode toggle

---

## License

MIT