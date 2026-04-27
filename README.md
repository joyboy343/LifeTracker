# ⚡ R2D2 — Layer 6

Your complete life OS: habits, academics, workout (1RM), body, nutrition, goals,
self-care, recovery, discipline, mood, pomodoro, supplements, schedule/exams,
analytics, AI Coach — plus PWA install support.

---

## 🐳 Run with Docker (recommended)

```bash
docker compose up --build
```
→ **http://localhost:2**

Background mode:
```bash
docker compose up --build -d
docker compose down   # to stop
```

---

## 💻 Run with Node.js

```bash
npm install
npm run dev
```
→ **http://localhost:2**

> ⚠️ Port 2 is below 1024. On **Linux** you may need:
> ```bash
> sudo npm run dev        # dev
> sudo docker compose up  # docker
> ```
> On **Windows / Mac** Docker Desktop it works without sudo.

---

## 📱 Install as PWA (phone / desktop)

1. Open **http://localhost:2** in Chrome/Edge/Safari
2. Click the install prompt  **or**  browser menu → "Add to Home Screen"
3. Works offline after first load

---

## 🤖 AI Coach Setup

1. Go to **AI Coach** in the sidebar
2. Get a key at [console.anthropic.com](https://console.anthropic.com)
3. Paste `sk-ant-api03-...` → Save
4. Stored only in your browser's localStorage

---

## 🗂 All Modules (Layer 6)

| Module       | What it does                                      |
|-------------|---------------------------------------------------|
| Habits       | Daily habit grid with streaks & categories        |
| Academics    | Subject × day study grid (Mon–Sun)                |
| Workout      | Session logger + 1RM calculator + PR detection    |
| Body         | Weight trend chart + measurements                 |
| Nutrition    | 7-row macro habit grid + 14-day heatmap           |
| Goals        | SMART goals with milestones & progress bars       |
| Self-Care    | Skincare & grooming checklist                     |
| Recovery     | Sleep hours, soreness, energy tracking            |
| Discipline   | No-fap, screen time, cold shower streaks          |
| **Mood**     | Daily 1-5 mood log with 14-day trend              |
| **Pomodoro** | Focus timer (work/break/longbreak) + session log  |
| **Supplements** | Supplement stack tracker with timing groups    |
| **Schedule** | Weekly lecture timetable + exam countdowns        |
| Analytics    | Radar chart, heatmap, patterns, identity scores   |
| AI Coach     | Claude Sonnet — full data context injected        |
| Calendar     | Monthly overview with per-day detail panel        |
| Settings     | Module toggles, theme, import/export, notifs      |

All data lives in **localStorage** — no server, no account, 100% local.

---

## 🛠 Production build

```bash
npm run build   # outputs to dist/
```
Deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages, nginx).
