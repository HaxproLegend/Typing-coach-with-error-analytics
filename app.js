(() => {
  'use strict';

  const WORDS = [
    'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i',
    'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
    'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
    'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
    'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me',
    'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take',
    'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other',
    'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also',
    'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way',
    'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
    'is', 'are', 'was', 'were', 'been', 'being', 'has', 'had', 'did', 'does',
    'made', 'find', 'here', 'many', 'such', 'long', 'away', 'right', 'still', 'must',
    'big', 'high', 'small', 'large', 'next', 'early', 'young', 'few', 'public', 'bad',
    'same', 'able', 'own', 'last', 'old', 'great', 'little', 'world', 'life', 'hand',
    'part', 'child', 'eye', 'place', 'week', 'case', 'point', 'home', 'water', 'room',
    'mother', 'area', 'money', 'story', 'fact', 'month', 'lot', 'study', 'book', 'word',
    'issue', 'side', 'kind', 'head', 'house', 'friend', 'father', 'power', 'hour', 'game',
    'line', 'end', 'member', 'law', 'car', 'city', 'name', 'team', 'minute', 'idea',
    'body', 'back', 'parent', 'face', 'others', 'level', 'office', 'door', 'health', 'person',
    'art', 'war', 'party', 'result', 'change', 'morning', 'reason', 'girl', 'guy', 'moment'
  ];

  const CODE_WORDS = [
    'const', 'let', 'return', 'async', 'await', 'function', 'import', 'export',
    'if', 'else', 'for', 'while', 'switch', 'case', 'break', 'true', 'false',
    'null', 'undefined', 'class', 'extends', 'new', 'this', 'try', 'catch',
    'throw', '=>', '===', '!==', '&&', '||', '[]', '{}', '()', 'console.log()',
    'map()', 'filter()', 'reduce()', 'Promise', 'JSON.parse()', 'fetch()'
  ];

  const STORAGE_KEY = 'typingCoachAttempts';
  const THEME_STORAGE_KEY = 'typingCoachTheme';
  const SETTINGS_STORAGE_KEY = 'neoTypeSettings';
  const PASSAGE_WORD_COUNT = 25;

  const THEMES = {
    acid: { name: 'Acid Yellow', accent: '#e8ff00', error: '#ff4d00', rgb: '232, 255, 0' },
    mint: { name: 'Cyber Mint', accent: '#00ffa3', error: '#ff2e63', rgb: '0, 255, 163' },
    cyan: { name: 'Electric Cyan', accent: '#00e5ff', error: '#ff3b6b', rgb: '0, 229, 255' },
    magenta: { name: 'Hot Magenta', accent: '#ff2a85', error: '#ff9e00', rgb: '255, 42, 133' },
    violet: { name: 'Solar Violet', accent: '#b829ff', error: '#ff4d00', rgb: '184, 41, 255' }
  };

  const CSS = `
    :root {
      --bg: #0a0a0a;
      --surface: #111111;
      --border: #222222;
      --accent: #e8ff00;
      --accent2: #ff4d00;
      --dim: #666666;
      --text: #f0f0f0;
      --neon: #e8ff00;
      --error: #ff4d00;
      --glow-rgb: 232, 255, 0;
      --font: 'JetBrains Mono', 'Fira Code', ui-monospace, Menlo, Consolas, monospace;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font);
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
      cursor: crosshair;
    }

    body {
      background-image:
        radial-gradient(ellipse 65% 40% at 50% 0%, rgba(var(--glow-rgb), 0.08), transparent 70%),
        radial-gradient(circle at 50% 50%, transparent 45%, rgba(0, 0, 0, 0.82) 100%),
        linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 40px 40px, 40px 40px;
      background-attachment: fixed;
    }

    .grain-overlay {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
      opacity: 0.4;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    }

    .container {
      max-width: 920px;
      margin: 0 auto;
      padding: 2.5rem 1.25rem 4rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
      min-height: 100vh;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid var(--border);
    }

    .title {
      margin: 0;
      font-size: clamp(1.1rem, 2.5vw, 1.45rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--text);
    }

    .title span {
      color: var(--accent);
      text-shadow: 0 0 12px rgba(232, 255, 0, 0.3);
    }

    .controls {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .hint {
      font-size: 0.72rem;
      color: var(--dim);
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    .hint kbd {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 2px;
      padding: 0.15rem 0.45rem;
      color: var(--text);
      font-family: var(--font);
      font-size: 0.72rem;
    }

    .btn {
      background: var(--surface);
      color: var(--accent);
      border: 1px solid var(--accent);
      border-radius: 2px;
      padding: 0.5rem 1rem;
      font-family: var(--font);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      transition: background 180ms ease, color 180ms ease, box-shadow 180ms ease, transform 150ms ease;
    }

    .btn:hover {
      background: var(--accent);
      color: var(--bg);
      box-shadow: 0 0 18px rgba(232, 255, 0, 0.35);
    }

    .btn:active {
      transform: translateY(1px);
    }

    .btn-danger {
      color: var(--error);
      border-color: var(--error);
    }

    .btn-danger:hover {
      background: var(--error);
      color: var(--bg);
      box-shadow: 0 0 18px rgba(255, 77, 0, 0.35);
    }

    .glass-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 2px;
      padding: 1.75rem;
      transition: border-color 200ms ease, box-shadow 200ms ease;
    }

    .typing-stage {
      position: relative;
      padding: 2.25rem 1.75rem;
      min-height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .typing-stage.pulse-ok {
      border-color: rgba(var(--glow-rgb), 0.5);
      box-shadow: 0 0 26px rgba(var(--glow-rgb), 0.14), inset 0 0 18px rgba(var(--glow-rgb), 0.05);
    }

    .typing-stage.pulse-err {
      border-color: rgba(255, 77, 0, 0.55);
      box-shadow: 0 0 24px rgba(255, 77, 0, 0.16), inset 0 0 16px rgba(255, 77, 0, 0.06);
    }

    .spark {
      position: absolute;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 10px var(--accent), 0 0 18px rgba(var(--glow-rgb), 0.8);
      pointer-events: none;
      z-index: 3;
      animation: sparkPop 420ms ease-out forwards;
    }

    @keyframes sparkPop {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 0.95; }
      100% { transform: translate(-50%, -18px) scale(0.1); opacity: 0; }
    }

    .theme-select {
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 2px;
      padding: 0.45rem 0.65rem;
      font-family: var(--font);
      font-size: 0.74rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      cursor: pointer;
      outline: none;
      transition: border-color 180ms ease;
    }

    .theme-select:hover,
    .theme-select:focus {
      border-color: var(--accent);
    }

    .pb-banner {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0.85rem;
      margin-bottom: 1.25rem;
      background: rgba(var(--glow-rgb), 0.12);
      border: 1px solid var(--accent);
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      box-shadow: 0 0 22px rgba(var(--glow-rgb), 0.35);
      animation: pbPulse 1.4s ease-in-out infinite alternate, pbSlideIn 380ms cubic-bezier(0.2, 0.9, 0.2, 1);
    }

    @keyframes pbPulse {
      from { box-shadow: 0 0 14px rgba(var(--glow-rgb), 0.28); }
      to { box-shadow: 0 0 28px rgba(var(--glow-rgb), 0.65); }
    }

    @keyframes pbSlideIn {
      from { opacity: 0; transform: translateY(-8px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .word-chart-wrap {
      margin: 1.5rem 0;
      padding: 1rem;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 2px;
      height: 210px;
      position: relative;
    }

    .timer-display {
      position: absolute;
      top: 0.75rem;
      left: 1rem;
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--accent);
      letter-spacing: 0.12em;
      text-shadow: 0 0 10px rgba(var(--glow-rgb), 0.4);
    }

    .live-wpm-display {
      position: absolute;
      top: 0.75rem;
      right: 1rem;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--dim);
      letter-spacing: 0.1em;
    }

    .live-hud {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
      padding: 0.75rem 1.25rem;
      font-size: 0.78rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--dim);
    }

    .live-hud-item strong {
      color: var(--accent);
      font-size: 0.95rem;
      margin-left: 0.35rem;
    }

    /* LIGHT MODE (EDITORIAL PAPER) */
    body.light-mode:not(.frutiger-aero):not(.night-glass) {
      --bg: #f4f4ef;
      --surface: #ffffff;
      --border: #d4d4ce;
      --dim: #737373;
      --text: #111111;
      --accent: #0f766e;
      --neon: #0f766e;
      --error: #dc2626;
      --glow-rgb: 15, 118, 110;
      background-image:
        radial-gradient(ellipse 65% 40% at 50% 0%, rgba(15, 118, 110, 0.06), transparent 70%),
        linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    }

    body.light-mode:not(.frutiger-aero):not(.night-glass) .grain-overlay {
      opacity: 0.12;
    }

    .settings-panel {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 1rem;
      padding: 1.25rem 1.75rem;
    }

    .setting-item {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .setting-item label {
      font-size: 0.68rem;
      color: var(--dim);
      text-transform: uppercase;
      letter-spacing: 0.16em;
    }

    .passage.view-scroll {
      white-space: nowrap;
      overflow: hidden;
    }

    .passage.view-tape {
      white-space: nowrap;
      overflow: hidden;
      scroll-behavior: smooth;
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%);
      mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%);
    }

    .passage.view-tape .word {
      display: inline-block;
      transition: opacity 240ms ease;
    }

    .passage.view-tape .word.fade-done {
      opacity: 0.25;
    }

    .passage.view-tape .word.fade-active {
      opacity: 1;
    }

    .passage.view-tape .word.fade-near {
      opacity: 0.85;
    }

    .passage.view-tape .word.fade-far {
      opacity: 0.45;
    }

    .passage.view-scroll .word {
      display: inline-block;
    }

    .passage.view-fade .word {
      transition: opacity 220ms ease, filter 220ms ease;
    }

    .passage.view-fade .word.fade-done {
      opacity: 0.22;
    }

    .passage.view-fade .word.fade-active {
      opacity: 1;
    }

    .passage.view-fade .word.fade-near {
      opacity: 0.68;
    }

    .passage.view-fade .word.fade-far {
      opacity: 0.18;
      filter: blur(0.6px);
    }

    .caret.style-block {
      width: 0.6em;
      opacity: 0.35;
    }

    .caret.style-underline {
      width: 0.6em;
      height: 3px !important;
      transform: translateY(1.35em);
    }

    /* LIQUID GLASS / FRUTIGER AERO (DARKENED & SOFTENED GRASSY HD) */
    body.frutiger-aero {
      cursor: default;
      color: #f0fdf4;
      background-color: #0b2938;
      background-image:
        linear-gradient(180deg, rgba(4, 18, 28, 0.36) 0%, rgba(4, 24, 16, 0.42) 100%),
        radial-gradient(circle at 18% 12%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 28%, transparent 55%),
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 900' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='sky' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='%230369a1'/%3E%3Cstop offset='48%25' stop-color='%230ea5e9'/%3E%3Cstop offset='72%25' stop-color='%2322c55e'/%3E%3Cstop offset='100%25' stop-color='%2314532d'/%3E%3C/linearGradient%3E%3Cfilter id='soft'%3E%3CfeGaussianBlur stdDeviation='6'/%3E%3C/filter%3E%3C/defs%3E%3Crect width='1440' height='900' fill='url(%23sky)'/%3E%3Cg filter='url(%23soft)'%3E%3Cpath d='M0,640 Q360,540 720,620 T1440,590 L1440,900 L0,900 Z' fill='%2322c55e' opacity='0.78'/%3E%3Cpath d='M0,700 Q420,620 840,710 T1440,670 L1440,900 L0,900 Z' fill='%2315803d' opacity='0.9'/%3E%3Ccircle cx='240' cy='180' r='90' fill='%23ffffff' opacity='0.22'/%3E%3Ccircle cx='1180' cy='240' r='130' fill='%23ffffff' opacity='0.16'/%3E%3C/g%3E%3C/svg%3E");
      background-size: cover;
      background-attachment: fixed;
    }

    body.frutiger-aero .grain-overlay {
      display: none;
    }

    body.frutiger-aero .header {
      border-bottom: 1px solid rgba(255, 255, 255, 0.45);
    }

    body.frutiger-aero .title {
      color: #ffffff;
      text-shadow: 0 2px 10px rgba(0, 40, 80, 0.28);
    }

    body.frutiger-aero .title span {
      color: #e0f2fe;
      text-shadow: 0 0 12px rgba(255, 255, 255, 0.65);
    }

    body.frutiger-aero .glass-card {
      background: linear-gradient(160deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.12) 55%, rgba(255, 255, 255, 0.22) 100%);
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      border: 1.5px solid rgba(255, 255, 255, 0.75);
      border-radius: 26px;
      box-shadow: 0 14px 36px rgba(0, 40, 80, 0.14), inset 0 2px 0 rgba(255, 255, 255, 0.9), inset 0 -2px 8px rgba(255, 255, 255, 0.25);
    }

    .aero-bubbles {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 0;
      display: none;
    }

    body.frutiger-aero .aero-bubbles,
    body.night-glass .aero-bubbles {
      display: block;
    }

    /* NIGHT SKY CYBERPUNK REFRACTIVE GLASS */
    body.night-glass {
      cursor: default;
      color: #e2e8f0;
      background-color: #050816;
      background-image:
        radial-gradient(circle at 18% 22%, rgba(0, 229, 255, 0.26) 0%, transparent 38%),
        radial-gradient(circle at 82% 28%, rgba(255, 42, 133, 0.24) 0%, transparent 40%),
        radial-gradient(circle at 50% 85%, rgba(184, 41, 255, 0.22) 0%, transparent 45%),
        linear-gradient(180deg, #040714 0%, #0b132b 55%, #120826 100%);
      background-attachment: fixed;
    }

    body.night-glass .grain-overlay {
      display: none;
    }

    body.night-glass .glass-card {
      background: linear-gradient(155deg, rgba(15, 23, 42, 0.48) 0%, rgba(15, 23, 42, 0.18) 60%, rgba(30, 41, 59, 0.35) 100%);
      border: 1.5px solid rgba(255, 255, 255, 0.28);
      border-radius: 26px;
      box-shadow: 0 16px 42px rgba(0, 0, 0, 0.55), inset 0 1.5px 0 rgba(255, 255, 255, 0.45), inset 0 -2px 10px rgba(0, 229, 255, 0.12);
    }

    body.night-glass .stat-box,
    body.night-glass .word-chart-wrap {
      background: rgba(15, 23, 42, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 16px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
    }

    body.night-glass .btn,
    body.night-glass .theme-select {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.05));
      color: var(--accent);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 999px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.35);
    }

    .aero-bubble {
      position: absolute;
      bottom: -140px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 28%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.22) 32%, rgba(255, 255, 255, 0.05) 68%, rgba(255, 255, 255, 0.45) 100%);
      border: 1px solid rgba(255, 255, 255, 0.65);
      box-shadow: inset 0 0 14px rgba(255, 255, 255, 0.45), 0 8px 24px rgba(0, 60, 120, 0.1);
      animation: aeroFloat linear infinite;
    }

    @keyframes aeroFloat {
      0% { transform: translateY(0) translateX(0) scale(0.95); opacity: 0; }
      10% { opacity: 0.85; }
      90% { opacity: 0.85; }
      100% { transform: translateY(-115vh) translateX(28px) scale(1.06); opacity: 0; }
    }

    body.frutiger-aero .stat-box,
    body.frutiger-aero .word-chart-wrap {
      background: rgba(255, 255, 255, 0.42);
      border: 1px solid rgba(255, 255, 255, 0.65);
      border-radius: 16px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
    }

    body.frutiger-aero .stat-label,
    body.frutiger-aero .hint,
    body.frutiger-aero .setting-item label {
      color: #1e3a2f;
    }

    body.frutiger-aero .stat-value,
    body.frutiger-aero .section-title,
    body.frutiger-aero .timer-display {
      color: #0369a1;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);
    }

    body.frutiger-aero .section-title::before {
      border-color: #0284c7;
      box-shadow: 0 0 8px rgba(2, 132, 199, 0.4);
    }

    body.frutiger-aero .btn,
    body.frutiger-aero .theme-select {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.75), rgba(224, 242, 254, 0.5));
      color: #0c4a6e;
      border: 1px solid rgba(255, 255, 255, 0.8);
      border-radius: 999px;
      box-shadow: 0 4px 12px rgba(0, 40, 80, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9);
    }

    body.frutiger-aero .btn:hover {
      background: linear-gradient(180deg, #ffffff, #bae6fd);
      color: #0369a1;
    }

    body.frutiger-aero .char {
      color: rgba(11, 37, 28, 0.42);
    }

    body.frutiger-aero .char.correct {
      color: #047857;
      text-shadow: 0 0 8px rgba(16, 185, 129, 0.25);
    }

    body.frutiger-aero .char.incorrect {
      color: #dc2626;
      text-shadow: none;
    }

    body.frutiger-aero .caret {
      background-color: #0284c7;
      box-shadow: 0 0 10px rgba(2, 132, 199, 0.6);
    }

    .passage {
      position: relative;
      width: 100%;
      font-size: clamp(1.25rem, 2.8vw, 1.75rem);
      line-height: 1.65;
      letter-spacing: 0.02em;
      user-select: none;
      word-break: break-word;
    }

    .word {
      display: inline-block;
      margin-right: 0.55em;
      white-space: nowrap;
    }

    .char {
      color: var(--dim);
      transition: color 150ms ease, text-shadow 150ms ease;
    }

    .char.correct {
      color: var(--accent);
      text-shadow: 0 0 8px rgba(232, 255, 0, 0.3);
    }

    .char.incorrect {
      color: var(--error);
      text-shadow: 0 0 8px rgba(255, 77, 0, 0.4);
      text-decoration: underline;
      text-decoration-color: rgba(255, 77, 0, 0.7);
      text-underline-offset: 4px;
    }

    .caret {
      position: absolute;
      width: 2px;
      background-color: var(--accent);
      box-shadow: 0 0 10px var(--accent), 0 0 20px rgba(232, 255, 0, 0.55);
      pointer-events: none;
      transition: left 150ms ease, top 150ms ease, height 150ms ease;
      z-index: 2;
    }

    .results-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .stat-box {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 2px;
      padding: 1.1rem 1.25rem;
    }

    .stat-label {
      font-size: 0.68rem;
      color: var(--dim);
      text-transform: uppercase;
      letter-spacing: 0.22em;
      margin-bottom: 0.4rem;
    }

    .stat-value {
      font-size: clamp(1.6rem, 3.5vw, 2.2rem);
      font-weight: 700;
      color: var(--accent);
      text-shadow: 0 0 14px rgba(232, 255, 0, 0.35);
    }

    .section-title {
      margin: 0 0 1rem;
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--accent);
      letter-spacing: 0.25em;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .section-title::before {
      content: '';
      width: 0.42rem;
      height: 0.42rem;
      flex: 0 0 0.42rem;
      border: 1px solid var(--accent);
      transform: rotate(45deg);
      box-shadow: 0 0 8px rgba(232, 255, 0, 0.4);
    }

    .error-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    .error-chip {
      background: var(--bg);
      border: 1px solid var(--border);
      border-left: 2px solid var(--error);
      border-radius: 2px;
      padding: 0.4rem 0.75rem;
      font-size: 0.85rem;
      color: var(--text);
    }

    .error-chip strong {
      color: var(--error);
    }

    .history-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 1rem;
    }

    .history-list {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.85rem;
    }

    .history-list th,
    .history-list td {
      text-align: left;
      padding: 0.65rem 0.5rem;
      border-bottom: 1px solid var(--border);
    }

    .history-list th {
      color: var(--dim);
      font-weight: 500;
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.16em;
    }

    .history-list td.neon {
      color: var(--accent);
      font-weight: 700;
    }

    .empty-state {
      color: var(--dim);
      font-size: 0.85rem;
      margin: 0.5rem 0;
    }

    .overall-errors {
      margin-top: 1.5rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border);
    }

    .hidden {
      display: none !important;
    }

    @media (max-width: 520px) {
      .container {
        padding: 1.25rem 0.9rem 2.5rem;
      }
      .glass-card {
        padding: 1.25rem;
      }
      .typing-stage {
        padding: 1.5rem 1rem;
      }
      .history-list th:nth-child(1),
      .history-list td:nth-child(1) {
        font-size: 0.75rem;
      }
    }
  `;

  const state = {
    words: [],
    charNodes: [],
    wordBoundaries: [],
    cursor: 0,
    typed: [],
    startTime: null,
    endTime: null,
    finished: false,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    currentStreak: 0,
    longestStreak: 0,
    errorsByChar: {},
    everErroredAt: new Set(),
    wordTimings: [],
    currentWordIdx: 0,
    timeMode: 'words',
    typingMode: 'normal',
    timerInterval: null,
    remainingSeconds: 0,
    chartInstance: null,
    settings: {
      visualStyle: 'brutalist',
      lightMode: false,
      view: 'standard',
      caretStyle: 'line',
      fontSize: 'medium',
      showLiveWpm: true,
      sparks: true
    }
  };

  let passageEl;
  let caretEl;
  let typingStageEl;
  let timerEl;
  let liveWpmEl;
  let hudTimeEl;
  let hudWpmEl;
  let hudAvgWpmEl;
  let hudAccEl;
  let settingsEl;
  let resultsEl;
  let historyEl;

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function buildAppShell() {
    const app = document.getElementById('app');

    const grain = document.createElement('div');
    grain.className = 'grain-overlay';
    document.body.appendChild(grain);

    const bubblesWrap = document.createElement('div');
    bubblesWrap.className = 'aero-bubbles';
    [
      { left: '8%', size: 68, dur: 14, delay: 0 },
      { left: '22%', size: 42, dur: 11, delay: 2 },
      { left: '38%', size: 96, dur: 18, delay: 4 },
      { left: '56%', size: 54, dur: 13, delay: 1 },
      { left: '72%', size: 84, dur: 16, delay: 3 },
      { left: '88%', size: 48, dur: 12, delay: 5 }
    ].forEach((b) => {
      const el = document.createElement('div');
      el.className = 'aero-bubble';
      el.style.left = b.left;
      el.style.width = `${b.size}px`;
      el.style.height = `${b.size}px`;
      el.style.animationDuration = `${b.dur}s`;
      el.style.animationDelay = `${b.delay}s`;
      bubblesWrap.appendChild(el);
    });
    document.body.appendChild(bubblesWrap);

    const container = document.createElement('div');
    container.className = 'container';

    const header = document.createElement('header');
    header.className = 'header';

    const title = document.createElement('h1');
    title.className = 'title';
    title.innerHTML = 'NeoType <span>// Error Analytics</span>';

    const controls = document.createElement('div');
    controls.className = 'controls';

    const hint = document.createElement('span');
    hint.className = 'hint';
    hint.innerHTML = '<kbd>Tab</kbd> to restart';

    const timeSelect = document.createElement('select');
    timeSelect.className = 'theme-select';
    timeSelect.setAttribute('aria-label', 'Select time mode');
    [
      ['words', '25 Words'],
      ['5', '5s'],
      ['10', '10s'],
      ['30', '30s'],
      ['60', '1 min']
    ].forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      timeSelect.appendChild(opt);
    });
    timeSelect.addEventListener('change', (e) => {
      state.timeMode = e.target.value;
      timeSelect.blur();
      resetTest();
    });

    const modeSelect = document.createElement('select');
    modeSelect.className = 'theme-select';
    modeSelect.setAttribute('aria-label', 'Select typing mode');
    [
      ['normal', 'Normal'],
      ['punctuation', 'Punctuation'],
      ['numbers', 'Numbers'],
      ['code', 'Code']
    ].forEach(([val, label]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = label;
      modeSelect.appendChild(opt);
    });
    modeSelect.addEventListener('change', (e) => {
      state.typingMode = e.target.value;
      modeSelect.blur();
      resetTest();
    });

    const themeSelect = document.createElement('select');
    themeSelect.className = 'theme-select';
    themeSelect.setAttribute('aria-label', 'Select neon theme');
    Object.entries(THEMES).forEach(([key, t]) => {
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = t.name;
      themeSelect.appendChild(opt);
    });
    const savedTheme = loadTheme();
    themeSelect.value = savedTheme;
    applyTheme(savedTheme);
    themeSelect.addEventListener('change', (e) => {
      applyTheme(e.target.value);
      themeSelect.blur();
    });

    const restartBtn = document.createElement('button');
    restartBtn.type = 'button';
    restartBtn.className = 'btn';
    restartBtn.textContent = 'Restart';
    restartBtn.addEventListener('click', () => {
      restartBtn.blur();
      resetTest();
    });

    const guideLink = document.createElement('a');
    guideLink.href = 'guide.html';
    guideLink.className = 'btn';
    guideLink.style.textDecoration = 'none';
    guideLink.textContent = 'Guidebook';

    const settingsBtn = document.createElement('button');
    settingsBtn.type = 'button';
    settingsBtn.className = 'btn';
    settingsBtn.textContent = 'Settings';
    settingsBtn.addEventListener('click', () => {
      settingsEl.classList.toggle('hidden');
      settingsBtn.blur();
    });

    const lightDarkBtn = document.createElement('button');
    lightDarkBtn.type = 'button';
    lightDarkBtn.className = 'btn';
    lightDarkBtn.id = 'light-dark-btn';
    lightDarkBtn.textContent = state.settings.lightMode ? '🌙 Dark' : '☀️ Light';
    lightDarkBtn.addEventListener('click', () => {
      state.settings.lightMode = !state.settings.lightMode;
      if (state.settings.visualStyle === 'aero' && !state.settings.lightMode) {
        state.settings.visualStyle = 'night-glass';
      } else if (state.settings.visualStyle === 'night-glass' && state.settings.lightMode) {
        state.settings.visualStyle = 'aero';
      }
      saveSettings();
      applySettings();
      lightDarkBtn.textContent = state.settings.lightMode ? '🌙 Dark' : '☀️ Light';
      lightDarkBtn.blur();
    });

    controls.append(hint, timeSelect, modeSelect, themeSelect, guideLink, settingsBtn, restartBtn, lightDarkBtn);
    header.append(title, controls);

    settingsEl = document.createElement('section');
    settingsEl.className = 'glass-card settings-panel hidden';
    buildSettingsPanel();

    const liveHudEl = document.createElement('section');
    liveHudEl.className = 'glass-card live-hud';
    liveHudEl.innerHTML = `
      <span class="live-hud-item">Time: <strong id="hud-time">--</strong></span>
      <span class="live-hud-item">WPM: <strong id="hud-wpm">0</strong></span>
      <span class="live-hud-item">Avg WPM: <strong id="hud-avg-wpm">0</strong></span>
      <span class="live-hud-item">Accuracy: <strong id="hud-acc">100%</strong></span>
    `;

    typingStageEl = document.createElement('section');
    typingStageEl.className = 'glass-card typing-stage';

    timerEl = document.createElement('div');
    timerEl.className = 'timer-display hidden';

    liveWpmEl = document.createElement('div');
    liveWpmEl.className = 'live-wpm-display hidden';

    passageEl = document.createElement('div');
    passageEl.className = 'passage';

    caretEl = document.createElement('div');
    caretEl.className = 'caret';

    typingStageEl.append(timerEl, liveWpmEl, passageEl, caretEl);

    resultsEl = document.createElement('section');
    resultsEl.className = 'glass-card hidden';

    historyEl = document.createElement('section');
    historyEl.className = 'glass-card hidden';

    container.append(header, settingsEl, liveHudEl, typingStageEl, resultsEl, historyEl);
    app.appendChild(container);
    hudTimeEl = document.getElementById('hud-time');
    hudWpmEl = document.getElementById('hud-wpm');
    hudAvgWpmEl = document.getElementById('hud-avg-wpm');
    hudAccEl = document.getElementById('hud-acc');
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        Object.assign(state.settings, JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(state.settings));
    } catch {
      // Ignore storage errors
    }
  }

  function applySettings() {
    if (!passageEl || !caretEl) return;
    document.body.classList.toggle('light-mode', Boolean(state.settings.lightMode));
    document.body.classList.toggle('frutiger-aero', state.settings.visualStyle === 'aero');
    document.body.classList.toggle('night-glass', state.settings.visualStyle === 'night-glass');
    const ldBtn = document.getElementById('light-dark-btn');
    if (ldBtn) ldBtn.textContent = state.settings.lightMode ? '🌙 Dark' : '☀️ Light';

    passageEl.classList.remove('view-scroll', 'view-fade', 'view-tape');
    if (state.settings.view === 'scroll') passageEl.classList.add('view-scroll');
    if (state.settings.view === 'fade') passageEl.classList.add('view-fade');
    if (state.settings.view === 'tape') passageEl.classList.add('view-tape');

    const sizes = { small: '1.15rem', medium: '1.5rem', large: '1.95rem' };
    passageEl.style.fontSize = sizes[state.settings.fontSize] || sizes.medium;

    caretEl.classList.remove('style-block', 'style-underline');
    if (state.settings.caretStyle === 'block') caretEl.classList.add('style-block');
    if (state.settings.caretStyle === 'underline') caretEl.classList.add('style-underline');

    if (liveWpmEl) {
      liveWpmEl.classList.toggle('hidden', !state.settings.showLiveWpm);
    }

    updateWordViewClasses();
    updateCaretPosition();
  }

  function buildSettingsPanel() {
    loadSettings();
    const makeSelect = (labelText, key, options) => {
      const wrap = document.createElement('div');
      wrap.className = 'setting-item';
      const lbl = document.createElement('label');
      lbl.textContent = labelText;
      const sel = document.createElement('select');
      sel.className = 'theme-select';
      options.forEach(([val, text]) => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = text;
        sel.appendChild(opt);
      });
      sel.value = String(state.settings[key]);
      sel.addEventListener('change', (e) => {
        const v = e.target.value;
        state.settings[key] = v === 'true' ? true : v === 'false' ? false : v;
        saveSettings();
        applySettings();
        sel.blur();
      });
      wrap.append(lbl, sel);
      return wrap;
    };

    settingsEl.append(
      makeSelect('Visual Style', 'visualStyle', [
        ['brutalist', 'Brutalist Neon'],
        ['aero', 'Liquid Glass (Aero)'],
        ['night-glass', 'Night Glass (Cyberpunk)']
      ]),
      makeSelect('Typing View', 'view', [
        ['standard', 'Standard'],
        ['scroll', 'Caret Scroll'],
        ['fade', 'Fade Focus'],
        ['tape', 'Tape Flow']
      ]),
      makeSelect('Caret Style', 'caretStyle', [
        ['line', 'Line'],
        ['block', 'Block'],
        ['underline', 'Underline']
      ]),
      makeSelect('Font Size', 'fontSize', [
        ['small', 'Small'],
        ['medium', 'Medium'],
        ['large', 'Large']
      ]),
      makeSelect('Live WPM', 'showLiveWpm', [
        ['true', 'On'],
        ['false', 'Off']
      ]),
      makeSelect('Typing Sparks', 'sparks', [
        ['true', 'On'],
        ['false', 'Off']
      ])
    );
  }

  function updateWordViewClasses() {
    if (!passageEl) return;
    const wordEls = passageEl.querySelectorAll('.word');
    const activeIdx = state.wordBoundaries.findIndex((b) => state.cursor >= b.start && state.cursor < b.end);
    const curIdx = activeIdx === -1 ? wordEls.length - 1 : activeIdx;

    wordEls.forEach((el, idx) => {
      el.classList.remove('fade-done', 'fade-active', 'fade-near', 'fade-far');
      if (state.settings.view !== 'fade' && state.settings.view !== 'tape') return;
      const diff = idx - curIdx;
      if (diff < 0) el.classList.add('fade-done');
      else if (diff === 0) el.classList.add('fade-active');
      else if (diff <= 2) el.classList.add('fade-near');
      else el.classList.add('fade-far');
    });
  }

  function generatePassage() {
    const wordCounts = { small: 40, medium: PASSAGE_WORD_COUNT, large: 16 };
    const count = state.timeMode === 'words' ? (wordCounts[state.settings.fontSize] || PASSAGE_WORD_COUNT) : 55;
    const punct = ['.', ',', '!', '?', ';', ':'];
    const selected = [];
    for (let i = 0; i < count; i++) {
      if (state.typingMode === 'code') {
        selected.push(CODE_WORDS[Math.floor(Math.random() * CODE_WORDS.length)]);
      } else if (state.typingMode === 'numbers' && Math.random() < 0.35) {
        selected.push(String(Math.floor(10 + Math.random() * 9990)));
      } else {
        let word = WORDS[Math.floor(Math.random() * WORDS.length)];
        if (state.typingMode === 'punctuation' && Math.random() < 0.3) {
          word += punct[Math.floor(Math.random() * punct.length)];
        }
        selected.push(word);
      }
    }
    return selected;
  }

  function renderPassage() {
    passageEl.innerHTML = '';
    state.charNodes = [];
    state.wordBoundaries = [];

    let flatIndex = 0;
    state.words.forEach((word, wIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word';
      const start = flatIndex;

      for (let i = 0; i < word.length; i++) {
        const chSpan = document.createElement('span');
        chSpan.className = 'char';
        chSpan.textContent = word[i];
        wordSpan.appendChild(chSpan);
        state.charNodes.push({
          el: chSpan,
          expected: word[i],
          isSpace: false
        });
        flatIndex++;
      }

      if (wIdx < state.words.length - 1) {
        const spaceSpan = document.createElement('span');
        spaceSpan.className = 'char';
        spaceSpan.textContent = ' ';
        wordSpan.appendChild(spaceSpan);
        state.charNodes.push({
          el: spaceSpan,
          expected: ' ',
          isSpace: true
        });
        flatIndex++;
      }

      state.wordBoundaries.push({ start, end: flatIndex });
      passageEl.appendChild(wordSpan);
    });

    updateCaretPosition();
  }

  function updateCaretPosition() {
    if (!caretEl || !passageEl || state.charNodes.length === 0) return;

    const targetIdx = Math.min(state.cursor, state.charNodes.length - 1);
    const node = state.charNodes[targetIdx];
    if (!node) return;

    if (state.settings.view === 'scroll' || state.settings.view === 'tape') {
      const ratio = state.settings.view === 'tape' ? 0.45 : 0.35;
      const offsetInPassage = node.el.offsetLeft - passageEl.clientWidth * ratio;
      passageEl.scrollLeft = Math.max(0, offsetInPassage);
    }

    const stageRect = typingStageEl.getBoundingClientRect();
    const charRect = node.el.getBoundingClientRect();

    let left = charRect.left - stageRect.left;
    if (state.cursor >= state.charNodes.length) {
      left = charRect.right - stageRect.left;
    }
    const top = charRect.top - stageRect.top;
    const height = charRect.height || 24;

    caretEl.style.left = `${left}px`;
    caretEl.style.top = `${top}px`;
    caretEl.style.height = `${height}px`;
  }

  function calculateWpm(correctChars, startTime, endTime) {
    if (!startTime || !endTime) return 0;
    const elapsedMinutes = (endTime - startTime) / 60000;
    if (elapsedMinutes <= 0) return 0;
    return Math.round((correctChars / 5) / elapsedMinutes);
  }

  function calculateAccuracy(correctKeystrokes, totalKeystrokes) {
    if (totalKeystrokes <= 0) return 0;
    return Math.round((correctKeystrokes / totalKeystrokes) * 100);
  }

  function updateStreak(isCorrect) {
    if (isCorrect) {
      state.currentStreak += 1;
      if (state.currentStreak > state.longestStreak) {
        state.longestStreak = state.currentStreak;
      }
    } else {
      state.currentStreak = 0;
    }
  }

  function recordError(expectedChar, position) {
    if (state.everErroredAt.has(position)) return;
    state.everErroredAt.add(position);
    const key = expectedChar.toLowerCase();
    state.errorsByChar[key] = (state.errorsByChar[key] || 0) + 1;
  }

  function getTopErrors(errorsMap, limit = 5) {
    return Object.entries(errorsMap)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, limit);
  }

  function formatErrorChar(ch) {
    return ch === ' ' ? 'space' : ch;
  }

  function loadAttempts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveAttempt(attempt) {
    try {
      const attempts = loadAttempts();
      attempts.push(attempt);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
    } catch {
      // Ignore storage quota or access errors
    }
  }

  function clearAttempts() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved && THEMES[saved] ? saved : 'acid';
    } catch {
      return 'acid';
    }
  }

  function applyTheme(key) {
    const theme = THEMES[key] || THEMES.acid;
    const root = document.documentElement.style;
    root.setProperty('--accent', theme.accent);
    root.setProperty('--neon', theme.accent);
    root.setProperty('--error', theme.error);
    root.setProperty('--glow-rgb', theme.rgb);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, key);
    } catch {
      // Ignore storage errors
    }

    if (state.chartInstance) {
      const ds = state.chartInstance.data.datasets[0];
      const ctx = state.chartInstance.ctx;
      const grad = ctx.createLinearGradient(0, 0, 0, 180);
      grad.addColorStop(0, `rgba(${theme.rgb}, 0.35)`);
      grad.addColorStop(1, `rgba(${theme.rgb}, 0.0)`);
      ds.borderColor = theme.accent;
      ds.pointBackgroundColor = theme.accent;
      ds.backgroundColor = grad;
      state.chartInstance.update();
    }
  }

  function pulseStage(isCorrect) {
    if (!typingStageEl) return;
    typingStageEl.classList.remove('pulse-ok', 'pulse-err');
    void typingStageEl.offsetWidth;
    typingStageEl.classList.add(isCorrect ? 'pulse-ok' : 'pulse-err');
    clearTimeout(typingStageEl._pulseTimer);
    typingStageEl._pulseTimer = setTimeout(() => {
      typingStageEl.classList.remove('pulse-ok', 'pulse-err');
    }, 180);
  }

  function spawnSpark() {
    if (!state.settings.sparks || !caretEl || !typingStageEl) return;
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.style.left = caretEl.style.left || '0px';
    spark.style.top = caretEl.style.top || '0px';
    typingStageEl.appendChild(spark);
    setTimeout(() => spark.remove(), 430);
  }

  function buildWordSpeedChartSvg(wordSpeeds) {
    if (!wordSpeeds.length) return '';
    const w = 680;
    const h = 150;
    const padX = 16;
    const padY = 18;
    const maxWpm = Math.max(40, ...wordSpeeds.map((d) => d.wpm));
    const stepX = wordSpeeds.length > 1 ? (w - padX * 2) / (wordSpeeds.length - 1) : 0;

    const points = wordSpeeds.map((d, i) => {
      const x = padX + i * stepX;
      const y = h - padY - ((d.wpm / maxWpm) * (h - padY * 2));
      return { x, y, wpm: d.wpm, word: d.word };
    });

    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)},${h - padY} L${points[0].x.toFixed(1)},${h - padY} Z`;

    const dots = points.map((p) =>
      `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.2" fill="var(--accent)"><title>${p.word}: ${p.wpm} WPM</title></circle>`
    ).join('');

    return `
      <div class="word-chart-wrap">
        <svg class="word-chart-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
          <defs>
            <linearGradient id="neonArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.32" />
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="var(--border)" stroke-width="1" />
          <path d="${areaPath}" fill="url(#neonArea)" />
          <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" />
          ${dots}
        </svg>
      </div>
    `;
  }

  function renderWordSpeedChart(wordSpeeds) {
    const canvas = document.getElementById('word-speed-chart');
    if (!canvas || typeof window.Chart === 'undefined') return;
    if (state.chartInstance) {
      state.chartInstance.destroy();
      state.chartInstance = null;
    }

    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#e8ff00';
    const glowRgb = getComputedStyle(document.documentElement).getPropertyValue('--glow-rgb').trim() || '232, 255, 0';
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 180);
    grad.addColorStop(0, `rgba(${glowRgb}, 0.35)`);
    grad.addColorStop(1, `rgba(${glowRgb}, 0.0)`);

    state.chartInstance = new window.Chart(ctx, {
      type: 'line',
      data: {
        labels: wordSpeeds.map((d, i) => `${i + 1}: ${d.word}`),
        datasets: [{
          label: 'Word WPM',
          data: wordSpeeds.map((d) => d.wpm),
          borderColor: accent,
          backgroundColor: grad,
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: accent,
          fill: true,
          tension: 0.35
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            ticks: { color: '#666666', maxRotation: 0, autoSkip: true, maxTicksLimit: 8 },
            grid: { color: 'rgba(255,255,255,0.04)' }
          },
          y: {
            beginAtZero: true,
            ticks: { color: '#666666' },
            grid: { color: 'rgba(255,255,255,0.05)' }
          }
        }
      }
    });
  }

  function finishTest() {
    if (state.finished) return;
    state.finished = true;
    state.endTime = performance.now();
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }

    const correctChars = state.typed.filter((entry, idx) => entry === state.charNodes[idx].expected).length;
    const wpm = calculateWpm(correctChars, state.startTime, state.endTime);
    const accuracy = calculateAccuracy(state.correctKeystrokes, state.totalKeystrokes);

    const previousBest = loadAttempts().reduce((max, a) => Math.max(max, a.wpm || 0), 0);
    const isNewPb = wpm > 0 && wpm > previousBest;

    const wordSpeeds = state.wordTimings
      .map((wt, idx) => {
        const word = state.words[idx] || '';
        const mins = wt && wt.start && wt.end ? (wt.end - wt.start) / 60000 : 0;
        const wordWpm = mins > 0 ? Math.round((word.length / 5) / mins) : 0;
        return { word, wpm: wordWpm };
      })
      .filter((d) => d.wpm > 0);

    const attempt = {
      date: new Date().toISOString(),
      wpm,
      accuracy,
      longestStreak: state.longestStreak,
      errorsByChar: { ...state.errorsByChar }
    };

    saveAttempt(attempt);
    renderResults(attempt, isNewPb, wordSpeeds);
    renderHistory();
    historyEl.classList.remove('hidden');
  }

  function renderResults(attempt, isNewPb = false, wordSpeeds = []) {
    const topErrors = getTopErrors(attempt.errorsByChar, 5);
    const errorsHtml = topErrors.length > 0
      ? `<div class="error-chips">${topErrors.map(([ch, count]) =>
          `<span class="error-chip"><strong>${formatErrorChar(ch)}</strong> - ${count}</span>`
        ).join('')}</div>`
      : '<p class="empty-state">No mistyped letters in this run.</p>';

    const pbHtml = isNewPb ? '<div class="pb-banner">★ New Personal Best!</div>' : '';
    const chartHtml = wordSpeeds.length > 0
      ? '<h2 class="section-title">Speed Per Word (WPM)</h2><div class="word-chart-wrap"><canvas id="word-speed-chart"></canvas></div>'
      : '';

    resultsEl.innerHTML = `
      ${pbHtml}
      <div class="results-grid">
        <div class="stat-box">
          <div class="stat-label">Net WPM</div>
          <div class="stat-value">${attempt.wpm}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Accuracy</div>
          <div class="stat-value">${attempt.accuracy}%</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Longest Streak</div>
          <div class="stat-value">${attempt.longestStreak}</div>
        </div>
      </div>
      ${chartHtml}
      <h2 class="section-title">Most Mistyped Letters</h2>
      ${errorsHtml}
    `;
    resultsEl.classList.remove('hidden');
    if (wordSpeeds.length > 0) {
      renderWordSpeedChart(wordSpeeds);
    }
  }

  function renderHistory() {
    const attempts = loadAttempts();
    const recent = attempts.slice(-10).reverse();

    const overallErrors = {};
    attempts.forEach((att) => {
      if (!att || typeof att.errorsByChar !== 'object' || !att.errorsByChar) return;
      Object.entries(att.errorsByChar).forEach(([ch, count]) => {
        overallErrors[ch] = (overallErrors[ch] || 0) + count;
      });
    });
    const topOverall = getTopErrors(overallErrors, 5);

    const headerHtml = `
      <div class="history-header">
        <h2 class="section-title" style="margin:0;">Recent Attempts (Last 10)</h2>
        ${attempts.length > 0 ? '<button type="button" class="btn btn-danger" id="clear-history-btn">Clear history</button>' : ''}
      </div>
    `;

    let tableHtml = '<p class="empty-state">No attempts yet</p>';
    if (recent.length > 0) {
      const rows = recent.map((att) => {
        const d = new Date(att.date);
        const dateStr = Number.isNaN(d.getTime()) ? '-' : d.toLocaleString();
        return `
          <tr>
            <td>${dateStr}</td>
            <td class="neon">${att.wpm}</td>
            <td>${att.accuracy}%</td>
            <td>${att.longestStreak}</td>
          </tr>
        `;
      }).join('');

      tableHtml = `
        <table class="history-list">
          <thead>
            <tr>
              <th>Date</th>
              <th>WPM</th>
              <th>Accuracy</th>
              <th>Streak</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    const overallHtml = `
      <div class="overall-errors">
        <h2 class="section-title">Overall Most Mistyped Letters</h2>
        ${topOverall.length > 0
          ? `<div class="error-chips">${topOverall.map(([ch, count]) =>
              `<span class="error-chip"><strong>${formatErrorChar(ch)}</strong> - ${count}</span>`
            ).join('')}</div>`
          : '<p class="empty-state">No attempts yet</p>'
        }
      </div>
    `;

    historyEl.innerHTML = headerHtml + tableHtml + overallHtml;

    const clearBtn = document.getElementById('clear-history-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (window.confirm('Clear all saved typing attempts?')) {
          clearAttempts();
          renderHistory();
        }
      });
    }
  }

  function handleKeydown(e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      resetTest();
      return;
    }

    if (state.finished) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'Shift' || e.key === 'CapsLock' || e.key === 'Escape') return;

    if (e.key === ' ') {
      e.preventDefault();
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (state.cursor <= 0) return;
      state.cursor -= 1;
      state.typed.pop();
      const node = state.charNodes[state.cursor];
      node.el.classList.remove('correct', 'incorrect');
      updateCaretPosition();
      return;
    }

    if (e.key.length !== 1) return;

    const now = performance.now();
    if (state.startTime === null) {
      state.startTime = now;
      if (state.timeMode !== 'words') {
        state.remainingSeconds = Number(state.timeMode);
        timerEl.textContent = `${state.remainingSeconds}s`;
        timerEl.classList.remove('hidden');
        state.timerInterval = setInterval(() => {
          state.remainingSeconds -= 1;
          const tText = `${Math.max(0, state.remainingSeconds)}s`;
          timerEl.textContent = tText;
          if (hudTimeEl) hudTimeEl.textContent = tText;
          if (state.remainingSeconds <= 0) {
            finishTest();
          }
        }, 1000);
      }
    }

    const currentNode = state.charNodes[state.cursor];
    if (!currentNode) return;

    const wIdx = state.wordBoundaries.findIndex((b) => state.cursor >= b.start && state.cursor < b.end);
    if (wIdx !== -1) {
      if (!state.wordTimings[wIdx]) {
        state.wordTimings[wIdx] = { start: now, end: now };
      } else {
        state.wordTimings[wIdx].end = now;
      }
    }

    state.totalKeystrokes += 1;
    const isCorrect = e.key === currentNode.expected;

    if (isCorrect) {
      state.correctKeystrokes += 1;
      currentNode.el.classList.add('correct');
      currentNode.el.classList.remove('incorrect');
      spawnSpark();
    } else {
      currentNode.el.classList.add('incorrect');
      currentNode.el.classList.remove('correct');
      recordError(currentNode.expected, state.cursor);
    }

    pulseStage(isCorrect);
    updateStreak(isCorrect);
    state.typed.push(e.key);
    state.cursor += 1;
    updateWordViewClasses();
    updateCaretPosition();

    if (state.startTime) {
      const mins = (performance.now() - state.startTime) / 60000;
      const liveWpm = mins > 0 ? Math.round((state.correctKeystrokes / 5) / mins) : 0;
      const liveAcc = calculateAccuracy(state.correctKeystrokes, state.totalKeystrokes);
      if (hudWpmEl) hudWpmEl.textContent = String(liveWpm);
      if (hudAccEl) hudAccEl.textContent = `${liveAcc}%`;
      if (state.timeMode === 'words' && hudTimeEl) {
        hudTimeEl.textContent = `${Math.floor((performance.now() - state.startTime) / 1000)}s`;
      }
      if (state.settings.showLiveWpm && liveWpmEl) {
        liveWpmEl.textContent = `${liveWpm} WPM`;
      }
    }

    if (state.cursor >= state.charNodes.length) {
      finishTest();
    }
  }

  function resetTest() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    if (state.chartInstance) {
      state.chartInstance.destroy();
      state.chartInstance = null;
    }
    state.words = generatePassage();
    state.cursor = 0;
    state.typed = [];
    state.startTime = null;
    state.endTime = null;
    state.finished = false;
    state.totalKeystrokes = 0;
    state.correctKeystrokes = 0;
    state.currentStreak = 0;
    state.longestStreak = 0;
    state.errorsByChar = {};
    state.everErroredAt = new Set();
    state.wordTimings = [];
    state.currentWordIdx = 0;

    if (state.timeMode !== 'words') {
      state.remainingSeconds = Number(state.timeMode);
      timerEl.textContent = `${state.remainingSeconds}s`;
      timerEl.classList.remove('hidden');
      if (hudTimeEl) hudTimeEl.textContent = `${state.remainingSeconds}s`;
    } else {
      timerEl.classList.add('hidden');
      if (hudTimeEl) hudTimeEl.textContent = '0s';
    }

    if (hudWpmEl) hudWpmEl.textContent = '0';
    if (hudAccEl) hudAccEl.textContent = '100%';
    if (hudAvgWpmEl) {
      const prev = loadAttempts();
      const avg = prev.length > 0 ? Math.round(prev.reduce((s, a) => s + (a.wpm || 0), 0) / prev.length) : 0;
      hudAvgWpmEl.textContent = String(avg);
    }

    if (liveWpmEl) {
      liveWpmEl.textContent = '0 WPM';
    }
    resultsEl.classList.add('hidden');
    resultsEl.innerHTML = '';
    historyEl.classList.add('hidden');
    renderPassage();
    applySettings();
  }

  function init() {
    injectStyles();
    buildAppShell();
    resetTest();
    renderHistory();

    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('resize', updateCaretPosition);
  }

  init();
})();
