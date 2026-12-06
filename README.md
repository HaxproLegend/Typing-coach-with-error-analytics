# NeoType — Typing Coach with Error Analytics

A Monkeytype-inspired, brutalist-neon typing trainer built with vanilla JavaScript, featuring real-time error analytics, per-word speed graphing, customizable typing views, and an interactive finger-placement guidebook.

## Features

- **Live HUD & Real-Time Feedback:** Tracks **Time**, **Current WPM**, **Avg WPM**, and **Accuracy %** live above the typing stage, with instant character-level highlighting and optional keystroke sparks.
- **Error Analytics:**
  - Permanently counts mistakes for accurate accuracy scoring even after backspacing.
  - Tracks your **Longest Mistake-Free Streak**.
  - Identifies your **Top 5 Most Mistyped Letters** per run and aggregated across all saved attempts.
- **Per-Word Speed Graph:** Visualizes WPM for every word in your run using **Chart.js** with a theme-reactive neon gradient.
- **Personal Best Celebrations:** Automatically detects new WPM records and triggers an animated **New Personal Best** banner.
- **3D Keyboard Feedback:** Explore error frequency on the results keyboard and follow the next key during guide drills, with the original 2D map retained as a fallback.
- **Time & Typing Modes:**
  - **Time Modes:** `25 Words` (scales with font size), `5s`, `10s`, `30s`, `1 min`.
  - **Typing Modes:** `Normal`, `Long & Difficult`, `Punctuation`, `Numbers`, `Code`.
- **Mobile Typing:** Tap the typing area to open the on-screen keyboard; settings are collapsed by default and can be opened when needed.
- **Typing Views & Settings:**
  - **Views:** `Standard`, `Caret Scroll`, `Fade Focus`, and `Tape Flow` (centered horizontal tape with smooth edge fading).
  - **Customization:** Caret styles (`Line`, `Block`, `Underline`), font sizes (`Small`, `Medium`, `Large`), 5 neon themes (`Acid Yellow`, `Cyber Mint`, `Electric Cyan`, `Hot Magenta`, `Solar Violet`), and a **Light / Dark** mode toggle.
- **Typing Sounds:** Choose `Mechanical`, `Classic`, `Soft Tap`, `Arcade`, or `Typewriter` for correct keystrokes; the incorrect-key sound remains unchanged.
- **Speed & Finger Guidebook (`guide.html`):** Interactive QWERTY finger-placement map and muscle-memory drills (`Home Row`, `Top Row Reach`, `Bottom Row`, `Speed Bigrams`).
- **Local Persistence:** Saves attempts, themes, and settings to `localStorage` (`typingCoachAttempts`, `typingCoachTheme`, `neoTypeSettings`).

## Project Structure

- `index.html` — Main application shell (loads Chart.js CDN and `app.js`).
- `app.js` — All UI, brutalist-neon CSS injection, typing engine, analytics, Chart.js rendering, and `localStorage` persistence.
- `keyboard3d.js` — Shared Three.js keyboard renderer for results error maps and guide drills.
- `vendor/three.min.js` — Local classic-script Three.js build used by the 3D keyboard.
- `guide.html` — Speed & Finger Guidebook shell.
- `guide.js` — Interactive keyboard finger map, muscle-memory drills, and technique guide.

## Getting Started

No build step or server required:

1. Clone or download the repository.
2. Open `index.html` directly in your browser.
3. Start typing immediately — press `Tab` anytime to restart with a fresh passage.
