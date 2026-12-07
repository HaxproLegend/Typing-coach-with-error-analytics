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

  const LONG_WORDS = [
    'accommodate', 'acknowledgment', 'algorithmic', 'ambiguous', 'anemometer',
    'anxiously', 'apparently', 'artificial', 'asynchronous', 'benevolent',
    'bioluminescence', 'bureaucracy', 'calculation', 'characteristic', 'circumstance',
    'conscientious', 'consequence', 'contemporary', 'cryptography', 'decomposition',
    'definitely', 'deteriorate', 'development', 'diligently', 'discrepancy',
    'electrolyte', 'entrepreneur', 'environment', 'exaggeration', 'extraordinary',
    'fluorescent', 'fundamental', 'handwriting', 'hierarchy', 'immediately',
    'inconvenient', 'independent', 'infrastructure', 'intelligence', 'intermittent',
    'juxtaposition', 'knowledgeable', 'labyrinthine', 'maintenance', 'metamorphosis',
    'miscellaneous', 'multiplication', 'nevertheless', 'observation', 'occasionally',
    'onomatopoeia', 'opportunity', 'parallelism', 'particularly', 'perseverance',
    'philosophical', 'photosynthesis', 'preliminary', 'privilege', 'pronunciation',
    'psychological', 'questionnaire', 'recommendation', 'refrigerator', 'responsibility',
    'rhythmically', 'satisfactory', 'simultaneous', 'specifically', 'specificity',
    'substantially', 'temperature', 'thoroughly', 'transformation', 'unbelievable',
    'unpredictable', 'unnecessary', 'vocabulary', 'wonderfully', 'xylophone',
    'zealousness', 'compartmentalize', 'extraterrestrial', 'magnetosphere',
    'congratulations', 'circumference', 'concentration'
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
  const USER_STORAGE_KEY = 'neoTypeUser';
  const WEAK_WORDS_KEY = 'neoTypeWeakWords';
  const PB_GHOST_KEY = 'neoTypePbGhost';
  const DAILY_STREAK_KEY = 'neoTypeDailyStreak';
  const PASSAGE_WORD_COUNT = 25;
  const TYPING_SOUND_OPTIONS = [
    ['mechanical', 'Mechanical (Full)'],
    ['classic', 'Classic'],
    ['soft', 'Soft Tap'],
    ['arcade', 'Arcade'],
    ['typewriter', 'Typewriter']
  ];

  const THEMES = {
    acid: { name: 'Acid Yellow', accent: '#e8ff00', lightAccent: '#5a6300', error: '#ff4d00', rgb: '232, 255, 0' },
    mint: { name: 'Cyber Mint', accent: '#00ffa3', lightAccent: '#006b44', error: '#ff2e63', rgb: '0, 255, 163' },
    cyan: { name: 'Electric Cyan', accent: '#00e5ff', lightAccent: '#006270', error: '#ff3b6b', rgb: '0, 229, 255' },
    magenta: { name: 'Hot Magenta', accent: '#ff2a85', lightAccent: '#9e0047', error: '#ff9e00', rgb: '255, 42, 133' },
    violet: { name: 'Solar Violet', accent: '#b829ff', lightAccent: '#6b00a3', error: '#ff4d00', rgb: '184, 41, 255' }
  };

  const CSS = `
    :root {
      --bg: #0a0a0a;
      --surface: #111111;
      --border: #222222;
      --accent: #e8ff00;
      --accent-text: #e8ff00;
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

    :focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 2px;
    }

    [data-tip] {
      position: relative;
    }

    [data-tip]:hover::after {
      content: attr(data-tip);
      position: absolute;
      bottom: calc(100% + 6px);
      left: 50%;
      transform: translateX(-50%);
      background: var(--bg);
      color: var(--accent);
      border: 1px solid var(--accent);
      padding: 0.25rem 0.5rem;
      font-size: 0.65rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      white-space: nowrap;
      pointer-events: none;
      z-index: 100;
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
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas:
        "title profile"
        "controls controls";
      align-items: center;
      gap: 1rem;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid var(--border);
    }

    .title {
      grid-area: title;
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
      grid-area: controls;
      display: flex;
      align-items: center;
      flex-wrap: nowrap;
      gap: 0.45rem;
      width: 100%;
      min-width: 0;
    }

    .btn.profile-btn {
      grid-area: profile;
      justify-self: end;
      width: 2.5rem;
      height: 2.5rem;
      padding: 0;
    }

    .profile-btn svg {
      width: 28px;
      height: 28px;
    }

    .controls .theme-select {
      flex: 1 1 0;
      min-width: 0;
      padding: 0.5rem 0.45rem;
      font-size: 0.68rem;
      letter-spacing: 0.06em;
    }

    .controls > .btn {
      flex: 0 0 auto;
      padding: 0.5rem 0.62rem;
      font-size: 0.68rem;
      letter-spacing: 0.08em;
    }

    .hint {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      white-space: nowrap;
      font-size: 0.7rem;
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
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      white-space: nowrap;
      background: var(--surface);
      color: var(--accent-text);
      border: 2px solid var(--accent);
      border-radius: 0;
      padding: 0.5rem 1rem;
      font-family: var(--font);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 4px 4px 0 var(--accent);
      transition: background 150ms ease, color 150ms ease, transform 120ms ease, box-shadow 120ms ease;
    }

    :where(button:not(:disabled), a[href], select, [role="button"], input[type="button"], input[type="submit"]) {
      cursor: pointer;
    }

    :where(button:not(:disabled), a[href], select, [role="button"], input[type="button"], input[type="submit"]):hover {
      filter: drop-shadow(0 0 7px var(--accent));
    }

    .pointer-glow {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 10001;
      width: 26px;
      height: 26px;
      border: 1px solid var(--accent);
      border-radius: 50%;
      box-shadow: 0 0 10px var(--accent), inset 0 0 6px var(--accent);
      opacity: 0;
      pointer-events: none;
      transform: translate(-50%, -50%) scale(0.7);
      transition: opacity 120ms ease, transform 120ms ease;
    }

    .pointer-glow.active {
      opacity: 0.9;
      transform: translate(-50%, -50%) scale(1);
    }

    @media (hover: none), (pointer: coarse) {
      .pointer-glow {
        display: none;
      }
    }

    .btn:hover {
      background: var(--accent);
      color: var(--bg);
      transform: translate(4px, 4px);
      box-shadow: 0 0 0 var(--accent);
    }

    .btn.guidebook-btn {
      --guidebook-accent: var(--error);
      border-color: var(--guidebook-accent);
      color: var(--guidebook-accent);
      box-shadow: 4px 4px 0 var(--guidebook-accent);
    }

    .btn.guidebook-btn:hover {
      background: var(--guidebook-accent);
      color: var(--bg);
      box-shadow: 0 0 0 var(--guidebook-accent);
    }

    body.light-mode:not(.frutiger-aero):not(.night-glass) .guidebook-btn {
      --guidebook-accent: var(--accent-text);
    }

    .btn:active {
      transform: translate(5px, 5px);
    }

    .btn-danger {
      color: var(--error);
      border-color: var(--error);
      box-shadow: 4px 4px 0 var(--error);
    }

    .btn-danger:hover {
      background: var(--error);
      color: var(--bg);
      transform: translate(4px, 4px);
      box-shadow: 0 0 0 var(--error);
    }

    .glass-card {
      background: var(--surface);
      border: 2px solid var(--border);
      border-radius: 0;
      padding: 1.75rem;
      box-shadow: 4px 4px 0 var(--accent);
      transition: border-color 200ms ease, opacity 200ms ease;
    }

    .typing-stage {
      position: relative;
      padding: 1.1rem 1.15rem;
      min-height: 150px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .mobile-typing-input {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 1px;
      height: 1px;
      padding: 0;
      border: 0;
      opacity: 0;
      font-size: 16px;
      pointer-events: none;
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
      appearance: none;
      -webkit-appearance: none;
      background: var(--surface);
      color: var(--accent);
      border: 1px solid var(--border);
      border-radius: 2px;
      padding: 0.5rem 0.85rem;
      font-family: var(--font);
      font-size: 0.76rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      cursor: pointer;
      outline: none;
      transition: border-color 180ms ease, box-shadow 180ms ease;
    }

    .theme-select:hover,
    .theme-select:focus {
      border-color: var(--accent);
      box-shadow: 0 0 12px rgba(var(--glow-rgb), 0.2);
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

    .error-map-card {
      margin: 1.5rem 0;
      padding: 1rem;
      background: var(--surface);
      border: 2px solid var(--border);
      box-shadow: 4px 4px 0 var(--border);
    }

    .error-map-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 0.75rem;
    }

    .error-map-toggle {
      display: flex;
      gap: 0.4rem;
    }

    .error-map-toggle .btn {
      padding: 0.35rem 0.65rem;
      font-size: 0.68rem;
    }

    .error-map-toggle .active {
      background: var(--accent);
      color: var(--bg);
    }

    .error-map-canvas {
      position: relative;
      height: 320px;
      min-height: 320px;
      overflow: hidden;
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
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%);
      mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%);
    }

    .passage-track {
      position: relative;
      display: inline-block;
      will-change: transform;
    }

    .char {
      transition: color 220ms cubic-bezier(0.22, 1, 0.36, 1), text-shadow 220ms ease, opacity 220ms ease;
    }

    .char.correct,
    .char.incorrect {
      animation: charGlow 220ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    @keyframes charGlow {
      0% { opacity: 0.45; }
      100% { opacity: 1; }
    }

    .startup-overlay {
      position: fixed;
      inset: 0;
      z-index: 10000;
      background: var(--bg);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1.1rem;
      transition: opacity 420ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .startup-overlay.fade-out {
      opacity: 0;
      pointer-events: none;
    }

    .startup-logo {
      margin: 0;
      font-size: clamp(1.6rem, 4vw, 2.3rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--text);
      transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease;
      will-change: transform;
    }

    .startup-logo span {
      color: var(--accent);
      text-shadow: 0 0 14px rgba(var(--glow-rgb), 0.4);
    }

    .startup-bar-track {
      width: 180px;
      height: 2px;
      background: var(--border);
      overflow: hidden;
      transition: opacity 220ms ease;
    }

    .startup-bar-fill {
      width: 0%;
      height: 100%;
      background: var(--accent);
      box-shadow: 0 0 10px var(--accent);
      transition: width 650ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .header, .settings-panel, .footer-hint {
      transition: opacity 200ms ease;
    }

    body.focus-locked .header,
    body.focus-locked .settings-panel,
    body.focus-locked .footer-hint {
      opacity: 0.15;
      pointer-events: none;
    }

    .typing-stage.is-paused .passage {
      filter: blur(4px);
      opacity: 0.4;
    }

    .delta-chip {
      display: inline-block;
      margin-left: 0.5rem;
      padding: 0.15rem 0.45rem;
      font-size: 0.72rem;
      font-weight: 700;
      border: 2px solid var(--border);
      vertical-align: middle;
    }

    .delta-chip.up { color: var(--accent-text); border-color: var(--accent); }
    .delta-chip.down { color: var(--error); border-color: var(--error); }

    .grade-stamp {
      display: inline-block;
      padding: 0.45rem 1rem;
      border: 3px solid var(--accent);
      color: var(--accent-text);
      font-size: 1.1rem;
      font-weight: 800;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      transform: rotate(-4deg);
      box-shadow: 4px 4px 0 var(--accent);
      animation: stampSlam 340ms cubic-bezier(0.2, 0.9, 0.2, 1);
    }

    @keyframes stampSlam {
      0% { transform: rotate(-4deg) scale(1.6); opacity: 0; }
      65% { transform: rotate(-4deg) scale(0.95); opacity: 1; }
      82% { transform: rotate(-2deg) scale(1.03); }
      100% { transform: rotate(-4deg) scale(1); }
    }

    .stagger-card {
      opacity: 0;
      transform: translateY(10px);
      animation: staggerIn 260ms ease forwards;
    }

    @keyframes staggerIn {
      to { opacity: 1; transform: translateY(0); }
    }

    .win-leak-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
      margin: 1.25rem 0;
    }

    .wl-card {
      background: var(--bg);
      border: 2px solid var(--border);
      padding: 1rem 1.2rem;
      box-shadow: 4px 4px 0 var(--border);
    }

    .wl-card.win { border-color: var(--accent); box-shadow: 4px 4px 0 var(--accent); }
    .wl-card.leak { border-color: var(--error); box-shadow: 4px 4px 0 var(--error); }

    .cmd-list {
      max-height: 280px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .cmd-item {
      padding: 0.55rem 0.75rem;
      background: var(--bg);
      border: 2px solid var(--border);
      color: var(--text);
      font-family: var(--font);
      font-size: 0.8rem;
      text-align: left;
      cursor: pointer;
    }

    .cmd-item.active, .cmd-item:hover {
      border-color: var(--accent);
      color: var(--accent-text);
    }

    .footer-hint {
      text-align: center;
      font-size: 0.72rem;
      color: var(--dim);
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding-top: 0.5rem;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }

    .confetti-piece {
      position: fixed;
      top: -12px;
      width: 8px;
      height: 12px;
      z-index: 10001;
      pointer-events: none;
      animation: confettiFall 1.5s cubic-bezier(0.2, 0.8, 0.3, 1) forwards;
    }

    @keyframes confettiFall {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(105vh) rotate(540deg); opacity: 0; }
    }

    .header, .settings-panel, .footer-hint {
      transition: opacity 200ms ease;
    }

    body.focus-locked .header,
    body.focus-locked .settings-panel,
    body.focus-locked .footer-hint {
      opacity: 0.15;
      pointer-events: none;
    }

    .typing-stage.is-paused .passage {
      filter: blur(4px);
      opacity: 0.4;
    }

    .delta-chip {
      display: inline-block;
      margin-left: 0.5rem;
      padding: 0.15rem 0.45rem;
      font-size: 0.72rem;
      font-weight: 700;
      border: 2px solid var(--border);
      vertical-align: middle;
    }

    .delta-chip.up { color: var(--accent-text); border-color: var(--accent); }
    .delta-chip.down { color: var(--error); border-color: var(--error); }

    .grade-stamp {
      display: inline-block;
      padding: 0.45rem 1rem;
      border: 3px solid var(--accent);
      color: var(--accent-text);
      font-size: 1.1rem;
      font-weight: 800;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      transform: rotate(-4deg);
      box-shadow: 4px 4px 0 var(--accent);
      animation: stampSlam 340ms cubic-bezier(0.2, 0.9, 0.2, 1);
    }

    @keyframes stampSlam {
      0% { transform: rotate(-4deg) scale(1.6); opacity: 0; }
      65% { transform: rotate(-4deg) scale(0.95); opacity: 1; }
      82% { transform: rotate(-2deg) scale(1.03); }
      100% { transform: rotate(-4deg) scale(1); }
    }

    .stagger-card {
      opacity: 0;
      transform: translateY(10px);
      animation: staggerIn 260ms ease forwards;
    }

    @keyframes staggerIn {
      to { opacity: 1; transform: translateY(0); }
    }

    .win-leak-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
      margin: 1.25rem 0;
    }

    .wl-card {
      background: var(--bg);
      border: 2px solid var(--border);
      padding: 1rem 1.2rem;
      box-shadow: 4px 4px 0 var(--border);
    }

    .wl-card.win { border-color: var(--accent); box-shadow: 4px 4px 0 var(--accent); }
    .wl-card.leak { border-color: var(--error); box-shadow: 4px 4px 0 var(--error); }

    .cmd-list {
      max-height: 280px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .cmd-item {
      padding: 0.55rem 0.75rem;
      background: var(--bg);
      border: 2px solid var(--border);
      color: var(--text);
      font-family: var(--font);
      font-size: 0.8rem;
      text-align: left;
      cursor: pointer;
    }

    .cmd-item.active, .cmd-item:hover {
      border-color: var(--accent);
      color: var(--accent-text);
    }

    .footer-hint {
      text-align: center;
      font-size: 0.72rem;
      color: var(--dim);
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding-top: 0.5rem;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }

    .confetti-piece {
      position: fixed;
      top: -12px;
      width: 8px;
      height: 12px;
      z-index: 10001;
      pointer-events: none;
      animation: confettiFall 1.5s cubic-bezier(0.2, 0.8, 0.3, 1) forwards;
    }

    @keyframes confettiFall {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(105vh) rotate(540deg); opacity: 0; }
    }

    .profile-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9998;
      background: rgba(0, 0, 0, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }

    .profile-modal {
      width: 100%;
      max-width: 360px;
      background: var(--surface);
      border: 1px solid var(--accent);
      border-radius: 2px;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      box-shadow: 0 0 28px rgba(var(--glow-rgb), 0.2);
    }

    .profile-input {
      width: 100%;
      background: var(--bg);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 2px;
      padding: 0.6rem 0.75rem;
      font-family: var(--font);
      font-size: 0.85rem;
      outline: none;
    }

    .profile-input:focus {
      border-color: var(--accent);
    }

    .passage.view-tape.pace-letter .passage-track {
      transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .passage.view-tape.pace-word .passage-track {
      transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .passage.view-tape.pace-glide .passage-track {
      transition: transform 480ms cubic-bezier(0.16, 1, 0.3, 1);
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

    .passage.mode-mirrored {
      transform: scaleX(-1);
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

    .ghost-caret {
      position: absolute;
      width: 2px;
      background-color: var(--dim);
      opacity: 0.55;
      pointer-events: none;
      transition: left 120ms linear, top 120ms linear, height 120ms linear;
      z-index: 1;
    }

    .pause-overlay {
      position: absolute;
      inset: 0;
      z-index: 10;
      background: rgba(10, 10, 10, 0.86);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--accent);
      cursor: pointer;
    }

    .analytics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.25rem;
      margin-top: 1rem;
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
      position: relative;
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
      position: relative;
      display: inline-block;
      color: var(--error);
      text-shadow: 0 0 8px rgba(255, 77, 0, 0.4);
      text-decoration: underline;
      text-decoration-color: rgba(255, 77, 0, 0.7);
      text-underline-offset: 4px;
    }

    .char.incorrect::after {
      content: '✕';
      position: absolute;
      top: -0.75em;
      left: 50%;
      transform: translateX(-50%);
      font-size: 0.52em;
      line-height: 1;
      font-weight: 700;
      color: var(--error);
      text-shadow: 0 0 6px rgba(255, 77, 0, 0.55);
      pointer-events: none;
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

    .profile-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .profile-auth-actions {
      display: flex;
      gap: 0.5rem;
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

    @media (max-width: 720px) {
      .controls {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 0.5rem;
      }

      .controls .hint {
        justify-content: center;
      }

      .controls .theme-select,
      .controls > .btn {
        width: 100%;
        min-width: 0;
        padding: 0.45rem 0.3rem;
        text-align: center;
        font-size: 0.62rem;
        letter-spacing: 0.04em;
      }
    }

    @media (max-width: 720px), (pointer: coarse) {
      .mobile-typing-input {
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 1;
        opacity: 0.01;
        pointer-events: auto;
        appearance: none;
        background: transparent;
        color: transparent;
        caret-color: transparent;
        outline: none;
      }

      body.focus-locked .header,
      body.focus-locked .settings-panel {
        opacity: 1;
        pointer-events: auto;
      }
    }

    @media (max-width: 520px) {
      .container {
        padding: 1.25rem 0.9rem 2.5rem;
      }
      .controls {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .controls .hint {
        grid-column: 1 / -1;
      }
      .glass-card {
        padding: 1.25rem;
      }
      .typing-stage {
        padding: 1.5rem 1rem;
        min-height: 190px;
      }
      .profile-actions {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .settings-panel {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .profile-auth-actions {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .profile-auth-actions .btn {
        min-width: 0;
        padding: 0.45rem 0.25rem;
        font-size: 0.62rem;
        letter-spacing: 0.07em;
      }
      .settings-panel {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.75rem;
        padding: 1rem;
      }
      .passage {
        font-size: clamp(1.1rem, 5vw, 1.4rem);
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
    paused: false,
    lastKeyTime: null,
    keystrokeDeltas: [],
    keyIntervals: {},
    bigramIntervals: {},
    ghostTimer: null,
    ghostCursor: 0,
    ghostDeltas: [],
    audioCtx: null,
    settings: {
      lightMode: false,
      view: 'standard',
      tapePace: 'letter',
      caretStyle: 'line',
      fontSize: 'medium',
      showLiveWpm: true,
      sparks: true,
      sound: true,
      typingSound: 'mechanical',
      ghostCaret: false
    }
  };

  let passageEl;
  let mobileTypingInputEl;
  let caretEl;
  let ghostCaretEl;
  let pauseOverlayEl;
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
  let kb3d = null;
  let runErrorMap = {};
  let allTimeErrorMap = {};
  let errorMapMode = 'run';

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  const SUN_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const USER_SVG = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  function getCurrentUser() {
    try {
      return localStorage.getItem(USER_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  }

  function getCommandShortcutLabel() {
    const platform = navigator.userAgentData?.platform || navigator.platform || '';
    return /mac|ipad/i.test(platform) ? 'Cmd+K' : 'Ctrl+K';
  }

  function initializePointerGlow() {
    const pointerGlow = document.createElement('div');
    pointerGlow.className = 'pointer-glow';
    pointerGlow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(pointerGlow);

    const clickableSelector = 'button:not(:disabled), a[href], select, [role="button"], input[type="button"], input[type="submit"]';
    document.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') {
        pointerGlow.classList.remove('active');
        return;
      }

      pointerGlow.style.left = `${event.clientX}px`;
      pointerGlow.style.top = `${event.clientY}px`;
      const target = event.target instanceof Element ? event.target.closest(clickableSelector) : null;
      pointerGlow.classList.toggle('active', Boolean(target));
    });

    window.addEventListener('blur', () => pointerGlow.classList.remove('active'));
  }

  function getUserKey(base) {
    const u = getCurrentUser();
    return u ? `${base}_${u}` : base;
  }

  function buildAppShell() {
    const app = document.getElementById('app');

    const grain = document.createElement('div');
    grain.className = 'grain-overlay';
    document.body.appendChild(grain);

    const container = document.createElement('div');
    container.className = 'container';

    const header = document.createElement('header');
    header.className = 'header';

    const title = document.createElement('h1');
    title.className = 'title';
    title.innerHTML = 'NeoType <span>// NeoFast your typing speed</span>';

    const controls = document.createElement('div');
    controls.className = 'controls';

    const isMobileViewport = window.matchMedia('(pointer: coarse), (max-width: 720px)').matches;
    const hint = document.createElement('span');
    hint.className = 'hint';
    hint.innerHTML = isMobileViewport ? 'Tap passage to type' : '<kbd>Tab</kbd> to restart';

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
      ['long-words', 'Long & Difficult'],
      ['punctuation', 'Punctuation'],
      ['case-sensitive', 'Case Sensitive'],
      ['numbers', 'Numbers'],
      ['code', 'Code'],
      ['reversed', 'Fun: Reversed'],
      ['mirrored', 'Fun: Mirrored'],
      ['alternating', 'Fun: aLtErNaTiNg'],
      ['weak', 'Weak Words'],
      ['weak-keys', 'Drill Weak Keys'],
      ['daily', 'Daily Challenge']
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
    guideLink.className = 'btn guidebook-btn';
    guideLink.style.textDecoration = 'none';
    guideLink.textContent = 'Guidebook';

    const settingsBtn = document.createElement('button');
    settingsBtn.type = 'button';
    settingsBtn.className = 'btn';
    settingsBtn.textContent = 'Settings';
    settingsBtn.setAttribute('aria-controls', 'settings-panel');
    settingsBtn.setAttribute('aria-expanded', String(!isMobileViewport));
    settingsBtn.addEventListener('click', () => {
      settingsEl.classList.toggle('hidden');
      settingsBtn.setAttribute('aria-expanded', String(!settingsEl.classList.contains('hidden')));
      settingsBtn.blur();
    });

    const lightDarkBtn = document.createElement('button');
    lightDarkBtn.type = 'button';
    lightDarkBtn.className = 'btn';
    lightDarkBtn.id = 'light-dark-btn';
    lightDarkBtn.innerHTML = state.settings.lightMode ? `${MOON_SVG}<span>Dark</span>` : `${SUN_SVG}<span>Light</span>`;
    lightDarkBtn.addEventListener('click', () => {
      state.settings.lightMode = !state.settings.lightMode;
      saveSettings();
      applySettings();
      lightDarkBtn.innerHTML = state.settings.lightMode ? `${MOON_SVG}<span>Dark</span>` : `${SUN_SVG}<span>Light</span>`;
      lightDarkBtn.blur();
    });

    const profileBtn = document.createElement('button');
    profileBtn.type = 'button';
    profileBtn.className = 'btn profile-btn';
    profileBtn.id = 'profile-btn';
    profileBtn.setAttribute('aria-label', 'User profile');
    const curUser = getCurrentUser();
    profileBtn.setAttribute('data-tip', curUser ? `User: ${curUser}` : 'Guest Profile');
    profileBtn.innerHTML = USER_SVG;
    profileBtn.addEventListener('click', () => {
      profileBtn.blur();
      openProfileModal();
    });

    controls.append(hint, timeSelect, modeSelect, themeSelect, guideLink, settingsBtn, restartBtn, lightDarkBtn);
    header.append(title, profileBtn, controls);

    settingsEl = document.createElement('section');
    settingsEl.className = `glass-card settings-panel${isMobileViewport ? ' hidden' : ''}`;
    settingsEl.id = 'settings-panel';
    buildSettingsPanel();

    const liveHudEl = document.createElement('section');
    liveHudEl.className = 'glass-card live-hud';
    liveHudEl.innerHTML = `
      <span class="live-hud-item">Time: <strong id="hud-time">--</strong></span>
      <span class="live-hud-item">WPM: <strong id="hud-wpm">--</strong></span>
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

    ghostCaretEl = document.createElement('div');
    ghostCaretEl.className = 'ghost-caret hidden';

    pauseOverlayEl = document.createElement('div');
    pauseOverlayEl.className = 'pause-overlay hidden';
    pauseOverlayEl.textContent = 'CLICK OR PRESS ANY KEY TO RESUME';
    pauseOverlayEl.addEventListener('click', () => resumeTest());

    mobileTypingInputEl = document.createElement('input');
    mobileTypingInputEl.type = 'text';
    mobileTypingInputEl.className = 'mobile-typing-input';
    mobileTypingInputEl.setAttribute('aria-label', 'Typing input');
    mobileTypingInputEl.setAttribute('autocomplete', 'off');
    mobileTypingInputEl.setAttribute('autocapitalize', 'off');
    mobileTypingInputEl.setAttribute('autocorrect', 'off');
    mobileTypingInputEl.setAttribute('spellcheck', 'false');
    mobileTypingInputEl.setAttribute('inputmode', 'text');
    mobileTypingInputEl.addEventListener('input', handleMobileTypingInput);
    typingStageEl.addEventListener('pointerdown', () => {
      if (window.matchMedia('(pointer: coarse), (max-width: 720px)').matches) {
        mobileTypingInputEl.focus({ preventScroll: true });
      }
    });

    typingStageEl.append(timerEl, liveWpmEl, passageEl, ghostCaretEl, caretEl, pauseOverlayEl, mobileTypingInputEl);

    resultsEl = document.createElement('section');
    resultsEl.className = 'glass-card hidden';
    resultsEl.setAttribute('aria-live', 'polite');

    historyEl = document.createElement('section');
    historyEl.className = 'glass-card hidden';

    const footerHintEl = document.createElement('footer');
    footerHintEl.className = 'footer-hint';
    footerHintEl.innerHTML = `${getCommandShortcutLabel()} Command Palette &nbsp;•&nbsp; ? Shortcuts &nbsp;•&nbsp; Tab Restart`;

    container.append(header, settingsEl, liveHudEl, typingStageEl, resultsEl, historyEl, footerHintEl);
    app.appendChild(container);
    hudTimeEl = document.getElementById('hud-time');
    hudWpmEl = document.getElementById('hud-wpm');
    hudAvgWpmEl = document.getElementById('hud-avg-wpm');
    hudAccEl = document.getElementById('hud-acc');
  }

  let profileModalOpen = false;

  function openProfileModal() {
    if (profileModalOpen) return;
    profileModalOpen = true;
    const backdrop = document.createElement('div');
    backdrop.className = 'profile-modal-backdrop';

    const curUser = getCurrentUser();
    const modal = document.createElement('div');
    modal.className = 'profile-modal';
    modal.innerHTML = `
      <h2 class="section-title" style="margin:0;">User Profile</h2>
      <p class="empty-state" style="margin:0;">Signed in as: <strong style="color:var(--accent);">${curUser || 'Guest'}</strong></p>
      <input type="text" class="profile-input" id="profile-username-input" placeholder="Enter username..." value="${curUser}" maxlength="24" />
      <div class="profile-actions">
        ${curUser ? '<button type="button" class="btn btn-danger" id="profile-logout-btn">Log Out</button>' : ''}
        <button type="button" class="btn" id="profile-close-btn">Cancel</button>
        <div class="profile-auth-actions">
          <button type="button" class="btn" id="profile-signup-btn">Sign Up</button>
          <button type="button" class="btn" id="profile-save-btn">Sign In</button>
        </div>
      </div>
    `;

    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    const close = () => {
      profileModalOpen = false;
      backdrop.remove();
    };

    const input = document.getElementById('profile-username-input');
    input.focus();

    document.getElementById('profile-close-btn').addEventListener('click', close);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });

    const applyUser = (name) => {
      try {
        if (name) localStorage.setItem(USER_STORAGE_KEY, name);
        else localStorage.removeItem(USER_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      const btn = document.getElementById('profile-btn');
      if (btn) {
        btn.innerHTML = USER_SVG;
        btn.setAttribute('data-tip', name ? `User: ${name}` : 'Guest Profile');
      }
      loadSettings();
      applySettings();
      applyTheme(loadTheme());
      const resultsWereVisible = resultsEl && !resultsEl.classList.contains('hidden');
      disposeResultsKeyboard();
      renderHistory();
      if (resultsWereVisible) mountResultsKeyboard();
      close();
    };

    document.getElementById('profile-save-btn').addEventListener('click', () => {
      applyUser(input.value.trim());
    });
    document.getElementById('profile-signup-btn').addEventListener('click', () => {
      applyUser(input.value.trim());
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') applyUser(input.value.trim());
      if (e.key === 'Escape') close();
    });

    const logoutBtn = document.getElementById('profile-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => applyUser(''));
    }
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(getUserKey(SETTINGS_STORAGE_KEY));
      if (raw) {
        Object.assign(state.settings, JSON.parse(raw));
      }
    } catch {
      // Ignore storage errors
    }
    if (!TYPING_SOUND_OPTIONS.some(([value]) => value === state.settings.typingSound)) {
      state.settings.typingSound = 'mechanical';
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(getUserKey(SETTINGS_STORAGE_KEY), JSON.stringify(state.settings));
    } catch {
      // Ignore storage errors
    }
  }

  function applySettings() {
    if (!passageEl || !caretEl) return;
    document.body.classList.toggle('light-mode', Boolean(state.settings.lightMode));
    const ldBtn = document.getElementById('light-dark-btn');
    if (ldBtn) ldBtn.innerHTML = state.settings.lightMode ? `${MOON_SVG}<span>Dark</span>` : `${SUN_SVG}<span>Light</span>`;

    passageEl.classList.remove('view-scroll', 'view-fade', 'view-tape', 'pace-letter', 'pace-word', 'pace-glide', 'mode-mirrored');
    if (state.typingMode === 'mirrored') passageEl.classList.add('mode-mirrored');
    if (state.settings.view === 'scroll') passageEl.classList.add('view-scroll');
    if (state.settings.view === 'fade') passageEl.classList.add('view-fade');
    if (state.settings.view === 'tape') {
      passageEl.classList.add('view-tape', `pace-${state.settings.tapePace || 'letter'}`);
    }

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
      makeSelect('Typing View', 'view', [
        ['standard', 'Standard'],
        ['scroll', 'Caret Scroll'],
        ['fade', 'Fade Focus'],
        ['tape', 'Tape Flow']
      ]),
      makeSelect('Tape Pace', 'tapePace', [
        ['letter', 'Per Letter'],
        ['word', 'Per Word'],
        ['glide', 'Smooth Glide']
      ]),
      makeSelect('Caret Style', 'caretStyle', [
        ['line', 'Line'],
        ['block', 'Block'],
        ['underline', 'Underline']
      ]),
      makeSelect('Ghost Caret', 'ghostCaret', [
        ['false', 'Off'],
        ['true', 'On']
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
      ]),
      makeSelect('Key Sounds', 'sound', [
        ['true', 'On'],
        ['false', 'Off']
      ]),
      makeSelect('Typing Sound', 'typingSound', TYPING_SOUND_OPTIONS)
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

  function loadWeakWords() {
    try {
      const raw = localStorage.getItem(getUserKey(WEAK_WORDS_KEY));
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveWeakWords(wordsList) {
    try {
      const existing = new Set(loadWeakWords());
      wordsList.forEach((w) => {
        if (w) existing.add(w);
      });
      localStorage.setItem(getUserKey(WEAK_WORDS_KEY), JSON.stringify(Array.from(existing).slice(-60)));
    } catch {
      // Ignore storage errors
    }
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getDailyDateStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getDailySeed() {
    const str = getDailyDateStr();
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getWeakKeyWords() {
    const attempts = loadAttempts();
    const weights = {};
    attempts.forEach((att) => {
      if (!att || !att.errorsByChar) return;
      Object.entries(att.errorsByChar).forEach(([ch, cnt]) => {
        weights[ch] = (weights[ch] || 0) + cnt;
      });
    });
    const keys = Object.keys(weights);
    if (keys.length === 0) return [];
    const scored = WORDS.map((w) => {
      let score = 0;
      for (let i = 0; i < w.length; i++) score += weights[w[i]] || 0;
      return { w, score };
    }).sort((a, b) => b.score - a.score);
    return scored.slice(0, 35).map((item) => item.w);
  }

  function generatePassage() {
    const wordCounts = { small: 40, medium: PASSAGE_WORD_COUNT, large: 16 };
    const count = state.timeMode === 'words' ? (wordCounts[state.settings.fontSize] || PASSAGE_WORD_COUNT) : 55;
    const punct = ['.', ',', '!', '?', ';', ':'];
    const weakPool = state.typingMode === 'weak' ? loadWeakWords() : [];
    const weakKeyPool = state.typingMode === 'weak-keys' ? getWeakKeyWords() : [];
    const rng = state.typingMode === 'daily' ? mulberry32(getDailySeed()) : Math.random;
    const selected = [];
    for (let i = 0; i < count; i++) {
      if (state.typingMode === 'weak' && weakPool.length > 0) {
        selected.push(weakPool[Math.floor(rng() * weakPool.length)]);
      } else if (state.typingMode === 'weak-keys' && weakKeyPool.length > 0) {
        selected.push(weakKeyPool[Math.floor(rng() * weakKeyPool.length)]);
      } else if (state.typingMode === 'long-words') {
        selected.push(LONG_WORDS[Math.floor(rng() * LONG_WORDS.length)]);
      } else if (state.typingMode === 'code') {
        selected.push(CODE_WORDS[Math.floor(rng() * CODE_WORDS.length)]);
      } else if (state.typingMode === 'numbers' && rng() < 0.35) {
        selected.push(String(Math.floor(10 + rng() * 9990)));
      } else {
        let word = WORDS[Math.floor(rng() * WORDS.length)];
        if (state.typingMode === 'punctuation' && rng() < 0.35) {
          word += punct[Math.floor(rng() * punct.length)];
        } else if (state.typingMode === 'case-sensitive') {
          if (rng() < 0.45) word = word[0].toUpperCase() + word.slice(1);
          else if (rng() < 0.15) word = word.toUpperCase();
        } else if (state.typingMode === 'reversed') {
          word = word.split('').reverse().join('');
        } else if (state.typingMode === 'alternating') {
          word = word.split('').map((c, idx) => (idx % 2 === 1 ? c.toUpperCase() : c)).join('');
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
    const track = document.createElement('div');
    track.className = 'passage-track';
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
      track.appendChild(wordSpan);
    });
    passageEl.appendChild(track);

    updateCaretPosition();
  }

  function playTone(ctx, now, type, startFrequency, endFrequency, duration, volume) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(startFrequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.005);
  }

  function playCorrectKeySound(ctx, now) {
    switch (state.settings.typingSound) {
      case 'classic': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(680, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.032);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.038);
        break;
      }
      case 'soft':
        playTone(ctx, now, 'sine', 540, 340, 0.065, 0.04);
        break;
      case 'arcade':
        playTone(ctx, now, 'square', 820, 480, 0.045, 0.032);
        playTone(ctx, now, 'triangle', 520, 310, 0.07, 0.026);
        break;
      case 'typewriter':
        playTone(ctx, now, 'square', 1350, 520, 0.025, 0.03);
        playTone(ctx, now, 'triangle', 260, 145, 0.075, 0.052);
        break;
      default:
        playTone(ctx, now, 'triangle', 390, 155, 0.085, 0.16);
        playTone(ctx, now, 'sine', 125, 82, 0.1, 0.05);
    }
  }

  function playKeyClick(isCorrect) {
    if (!state.settings.sound) return;
    try {
      if (!state.audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        state.audioCtx = new Ctx();
      }
      const ctx = state.audioCtx;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      if (isCorrect) {
        playCorrectKeySound(ctx, now);
        return;
      }

      const duration = 0.12;
      const noiseBuffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
      const noiseData = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseData.length; i++) {
        noiseData[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(360, now);
      filter.Q.value = 0.7;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.055, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + duration);

      const tone = ctx.createOscillator();
      const toneGain = ctx.createGain();
      tone.type = 'triangle';
      tone.frequency.setValueAtTime(92, now);
      tone.frequency.exponentialRampToValueAtTime(58, now + 0.1);
      toneGain.gain.setValueAtTime(0.035, now);
      toneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      tone.connect(toneGain);
      toneGain.connect(ctx.destination);
      tone.start(now);
      tone.stop(now + 0.105);

      const bass = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(48, now);
      bass.frequency.exponentialRampToValueAtTime(38, now + 0.11);
      bassGain.gain.setValueAtTime(0.012, now);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      bass.connect(bassGain);
      bassGain.connect(ctx.destination);
      bass.start(now);
      bass.stop(now + 0.12);
    } catch {
      // Ignore audio errors
    }
  }

  function playPbFanfare() {
    if (!state.settings.sound) return;
    try {
      if (!state.audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        state.audioCtx = new Ctx();
      }
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const t = state.audioCtx.currentTime + i * 0.075;
        const osc = state.audioCtx.createOscillator();
        const gain = state.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.06, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(state.audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    } catch {
      // Ignore audio errors
    }
  }

  function spawnConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#e8ff00';
    const colors = [accent, '#ffffff', '#ff4d00', '#00e5ff'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      piece.style.animationDuration = `${1.1 + Math.random() * 0.6}s`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1900);
    }
  }

  function stopGhostReplay() {
    if (state.ghostTimer !== null) {
      clearTimeout(state.ghostTimer);
      state.ghostTimer = null;
    }
    if (ghostCaretEl) ghostCaretEl.classList.add('hidden');
  }

  function startGhostReplay() {
    stopGhostReplay();
    if (!state.settings.ghostCaret) return;
    try {
      const raw = localStorage.getItem(getUserKey(PB_GHOST_KEY));
      state.ghostDeltas = raw ? JSON.parse(raw) : [];
    } catch {
      state.ghostDeltas = [];
    }
    if (!Array.isArray(state.ghostDeltas) || state.ghostDeltas.length === 0) {
      state.ghostDeltas = [];
      return;
    }
    state.ghostCursor = 0;
    ghostCaretEl.classList.remove('hidden');
    stepGhostReplay();
  }

  function stepGhostReplay() {
    if (state.finished || state.paused) return;
    if (state.ghostCursor >= state.charNodes.length || state.ghostCursor >= state.ghostDeltas.length) {
      stopGhostReplay();
      return;
    }

    const node = state.charNodes[state.ghostCursor];
    if (node && node.el) {
      const stageRect = typingStageEl.getBoundingClientRect();
      const charRect = node.el.getBoundingClientRect();
      ghostCaretEl.style.left = `${charRect.left - stageRect.left - typingStageEl.clientLeft}px`;
      ghostCaretEl.style.top = `${charRect.top - stageRect.top - typingStageEl.clientTop}px`;
      ghostCaretEl.style.height = `${charRect.height || 24}px`;
    }

    const nextCursor = state.ghostCursor + 1;
    const delay = Math.max(25, Math.min(800, state.ghostDeltas[nextCursor] || 120));
    state.ghostTimer = setTimeout(() => {
      state.ghostTimer = null;
      state.ghostCursor = nextCursor;
      stepGhostReplay();
    }, delay);
  }

  function resumeGhostReplay() {
    if (!state.settings.ghostCaret || state.ghostDeltas.length === 0 || state.ghostCursor >= state.charNodes.length) {
      return;
    }
    ghostCaretEl.classList.remove('hidden');
    stepGhostReplay();
  }

  function setFocusLocked(locked) {
    document.body.classList.toggle('focus-locked', locked);
  }

  function pauseTest() {
    if (state.startTime === null || state.finished || state.paused) return;
    state.paused = true;
    setFocusLocked(false);
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    stopGhostReplay();
    if (typingStageEl) typingStageEl.classList.add('is-paused');
    if (pauseOverlayEl) pauseOverlayEl.classList.remove('hidden');
  }

  function resumeTest() {
    if (!state.paused) return;
    state.paused = false;
    resumeGhostReplay();
    if (typingStageEl) typingStageEl.classList.remove('is-paused');
    if (pauseOverlayEl) pauseOverlayEl.classList.add('hidden');
    if (state.timeMode !== 'words' && !state.finished && state.remainingSeconds > 0) {
      state.timerInterval = setInterval(() => {
        state.remainingSeconds -= 1;
        const tText = `${Math.max(0, state.remainingSeconds)}s`;
        timerEl.textContent = tText;
        if (hudTimeEl) hudTimeEl.textContent = tText;
        if (state.remainingSeconds <= 0) finishTest();
      }, 1000);
    }
  }

  function exportShareCard(attempt) {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 360;
    const ctx = canvas.getContext('2d');
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#e8ff00';

    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, 720, 360);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, 688, 328);

    ctx.fillStyle = '#f0f0f0';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('NEOTYPE // NEOFAST', 44, 66);

    ctx.fillStyle = accent;
    ctx.font = 'bold 64px monospace';
    ctx.fillText(`${attempt.wpm} WPM`, 44, 165);

    ctx.fillStyle = '#f0f0f0';
    ctx.font = '24px monospace';
    ctx.fillText(`ACCURACY: ${attempt.accuracy}%`, 44, 225);
    ctx.fillText(`STREAK: ${attempt.longestStreak}`, 44, 265);
    ctx.fillStyle = '#666666';
    ctx.font = '16px monospace';
    ctx.fillText(new Date(attempt.date).toLocaleDateString(), 44, 312);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `neotype-${attempt.wpm}wpm.png`;
    a.click();
  }

  function updateCaretPosition() {
    if (!caretEl || !passageEl || state.charNodes.length === 0) return;

    const targetIdx = Math.min(state.cursor, state.charNodes.length - 1);
    const node = state.charNodes[targetIdx];
    if (!node) return;

    const track = passageEl.querySelector('.passage-track');
    if (state.settings.view === 'tape' && track) {
      const wIdx = state.wordBoundaries.findIndex((b) => state.cursor >= b.start && state.cursor < b.end);
      const wordEl = wIdx !== -1 ? track.children[wIdx] : null;
      const charInTrack = (wordEl ? wordEl.offsetLeft : 0) + node.el.offsetLeft;
      const targetOffset = state.settings.tapePace === 'word' && wordEl
        ? wordEl.offsetLeft
        : charInTrack;
      const centerOffset = targetOffset - passageEl.clientWidth * 0.45;
      track.style.transform = `translate3d(${-centerOffset}px, 0, 0)`;

      const charLeft = state.cursor >= state.charNodes.length
        ? charInTrack + node.el.offsetWidth
        : charInTrack;
      caretEl.style.left = `${passageEl.offsetLeft + charLeft - centerOffset}px`;
      caretEl.style.top = `${passageEl.offsetTop + (wordEl ? wordEl.offsetTop : 0) + node.el.offsetTop}px`;
      caretEl.style.height = `${node.el.offsetHeight || 24}px`;
      return;
    }

    if (track) {
      track.style.transform = 'none';
      if (state.settings.view === 'scroll') {
        const passageRect = passageEl.getBoundingClientRect();
        const charRect = node.el.getBoundingClientRect();
        const caretCenter = charRect.left - passageRect.left + passageEl.scrollLeft + charRect.width / 2;
        const maxScroll = Math.max(0, passageEl.scrollWidth - passageEl.clientWidth);
        passageEl.scrollLeft = Math.max(0, Math.min(
          caretCenter - passageEl.clientWidth / 2,
          maxScroll
        ));
      }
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
      const raw = localStorage.getItem(getUserKey(STORAGE_KEY));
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
      localStorage.setItem(getUserKey(STORAGE_KEY), JSON.stringify(attempts));
    } catch {
      // Ignore storage quota or access errors
    }
  }

  function clearAttempts() {
    try {
      localStorage.removeItem(getUserKey(STORAGE_KEY));
    } catch {
      // Ignore storage access errors
    }
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(getUserKey(THEME_STORAGE_KEY));
      return saved && THEMES[saved] ? saved : 'acid';
    } catch {
      return 'acid';
    }
  }

  function applyTheme(key) {
    const theme = THEMES[key] || THEMES.acid;
    const root = document.documentElement.style;
    root.setProperty('--accent', theme.accent);
    root.setProperty('--accent-text', state.settings.lightMode ? theme.lightAccent : theme.accent);
    root.setProperty('--neon', theme.accent);
    root.setProperty('--error', theme.error);
    root.setProperty('--glow-rgb', theme.rgb);
    try {
      localStorage.setItem(getUserKey(THEME_STORAGE_KEY), key);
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
    if (kb3d) kb3d.refreshTheme();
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

  function animateCountUp(el, target, suffix = '') {
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 600;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(step);
  }

  function getGradeStamp(wpm, acc, avgWpm) {
    if (acc >= 97) return 'CLEAN RUN';
    if (wpm > avgWpm && acc < 92) return 'FAST BUT SLOPPY';
    if (acc >= 92) return 'STEADY';
    return 'WARM-UP';
  }

  function startWeakKeyPractice(ch) {
    const key = ch.toLowerCase();
    const matching = WORDS.filter((w) => w.includes(key));
    state.typingMode = 'normal';
    const modeSel = document.querySelector('select[aria-label="Select typing mode"]');
    if (modeSel) modeSel.value = 'normal';
    resetTest();
    if (matching.length >= 4) {
      const count = state.words.length;
      state.words = Array.from({ length: count }, () => matching[Math.floor(Math.random() * matching.length)]);
      renderPassage();
      applySettings();
    }
  }

  function openCommandPalette() {
    if (profileModalOpen) return;
    profileModalOpen = true;
    const backdrop = document.createElement('div');
    backdrop.className = 'profile-modal-backdrop';

    const commands = [
      ...['words', '5', '10', '30', '60'].map((m) => ({
        label: `Time Mode: ${m === 'words' ? '25 Words' : m === '60' ? '1 min' : m + 's'}`,
        action: () => {
          state.timeMode = m;
          const s = document.querySelector('select[aria-label="Select time mode"]');
          if (s) s.value = m;
          resetTest();
        }
      })),
      ...[['normal', 'Normal'], ['long-words', 'Long & Difficult'], ['punctuation', 'Punctuation'], ['numbers', 'Numbers'], ['code', 'Code']].map(([v, l]) => ({
        label: `Text Type: ${l}`,
        action: () => {
          state.typingMode = v;
          const s = document.querySelector('select[aria-label="Select typing mode"]');
          if (s) s.value = v;
          resetTest();
        }
      })),
      ...[['standard', 'Standard'], ['scroll', 'Caret Scroll'], ['fade', 'Fade Focus'], ['tape', 'Tape Flow']].map(([v, l]) => ({
        label: `Typing View: ${l}`,
        action: () => { state.settings.view = v; saveSettings(); applySettings(); }
      })),
      ...Object.entries(THEMES).map(([k, t]) => ({
        label: `Theme: ${t.name}`,
        action: () => {
          applyTheme(k);
          const s = document.querySelector('select[aria-label="Select neon theme"]');
          if (s) s.value = k;
        }
      })),
      { label: 'Toggle Light / Dark Mode', action: () => document.getElementById('light-dark-btn')?.click() },
      { label: 'Open Profile', action: () => setTimeout(openProfileModal, 10) },
      { label: 'Open Guidebook', action: () => { window.location.href = 'guide.html'; } },
      { label: 'Clear History', action: () => { if (window.confirm('Clear all saved typing attempts?')) { clearAttempts(); renderHistory(); } } }
    ];

    const modal = document.createElement('div');
    modal.className = 'profile-modal';
    modal.innerHTML = `
      <h2 class="section-title" style="margin:0;">Command Palette</h2>
      <input type="text" class="profile-input" id="cmd-search-input" placeholder="Type a command..." />
      <div class="cmd-list" id="cmd-list"></div>
    `;
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    const input = document.getElementById('cmd-search-input');
    const listEl = document.getElementById('cmd-list');
    let activeIdx = 0;
    let filtered = commands;

    const close = () => {
      profileModalOpen = false;
      backdrop.remove();
    };

    const renderList = () => {
      const q = input.value.trim().toLowerCase();
      filtered = commands.filter((c) => c.label.toLowerCase().includes(q));
      activeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
      listEl.innerHTML = '';
      filtered.forEach((cmd, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmd-item' + (idx === activeIdx ? ' active' : '');
        btn.textContent = cmd.label;
        btn.addEventListener('click', () => { close(); cmd.action(); });
        listEl.appendChild(btn);
      });
    };

    input.addEventListener('input', () => { activeIdx = 0; renderList(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = (activeIdx + 1) % Math.max(1, filtered.length); renderList(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = (activeIdx - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length); renderList(); }
      else if (e.key === 'Enter' && filtered[activeIdx]) { e.preventDefault(); const act = filtered[activeIdx].action; close(); act(); }
    });
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    renderList();
    input.focus();
  }

  function openShortcutCheatSheet() {
    if (profileModalOpen) return;
    profileModalOpen = true;
    const backdrop = document.createElement('div');
    backdrop.className = 'profile-modal-backdrop';
    const modal = document.createElement('div');
    modal.className = 'profile-modal';
    modal.innerHTML = `
      <h2 class="section-title" style="margin:0;">Keyboard Shortcuts</h2>
      <p class="empty-state" style="margin:0;"><strong style="color:var(--accent-text);">Tab</strong> — Restart test</p>
      <p class="empty-state" style="margin:0;"><strong style="color:var(--accent-text);">${getCommandShortcutLabel()}</strong> — Command palette</p>
      <p class="empty-state" style="margin:0;"><strong style="color:var(--accent-text);">?</strong> — Show this cheat-sheet</p>
      <p class="empty-state" style="margin:0;"><strong style="color:var(--accent-text);">Backspace</strong> — Delete last character</p>
      <button type="button" class="btn" id="shortcut-close-btn">Close</button>
    `;
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);
    const close = () => { profileModalOpen = false; backdrop.remove(); };
    document.getElementById('shortcut-close-btn').addEventListener('click', close);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  }

  function finishTest() {
    if (state.paused) return;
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

    const runWeakWords = [];
    state.wordBoundaries.forEach((b, idx) => {
      for (let p = b.start; p < b.end; p++) {
        if (state.everErroredAt.has(p) && state.words[idx]) {
          runWeakWords.push(state.words[idx]);
          break;
        }
      }
    });
    if (runWeakWords.length > 0) {
      saveWeakWords(runWeakWords);
    }

    stopGhostReplay();
    if (isNewPb) {
      spawnConfetti();
      playPbFanfare();
    }

    if (isNewPb && state.keystrokeDeltas.length > 0) {
      try {
        localStorage.setItem(getUserKey(PB_GHOST_KEY), JSON.stringify(state.keystrokeDeltas));
      } catch {
        // Ignore storage errors
      }
    }

    saveAttempt(attempt);
    renderHistory();
    renderResults(attempt, isNewPb, wordSpeeds);
    historyEl.classList.remove('hidden');
  }

  function disposeResultsKeyboard() {
    if (!kb3d) return;
    kb3d.dispose();
    kb3d = null;
  }

  function updateResultsKeyboard() {
    if (!kb3d) return;
    const errors = errorMapMode === 'all' ? allTimeErrorMap : runErrorMap;
    const label = errorMapMode === 'all' ? 'ALL TIME' : 'THIS RUN';
    const host = document.getElementById('results-keyboard-3d');
    kb3d.setErrorData(errors, label);
    if (host) {
      const topErrors = getTopErrors(errors, 3);
      host.setAttribute(
        'aria-label',
        topErrors.length
          ? `${label}: ${topErrors.map(([key, count]) => `${formatErrorChar(key)} ${count} errors`).join(', ')}`
          : errorMapMode === 'all' ? 'No errors all time' : 'No errors this run'
      );
    }
  }

  function mountResultsKeyboard() {
    const card = document.getElementById('error-map-card');
    const host = document.getElementById('results-keyboard-3d');
    if (!card || !host) return;
    if (typeof window.THREE === 'undefined' || !window.NeoKeyboard3D) {
      card.remove();
      return;
    }

    kb3d = window.NeoKeyboard3D.mount(host, {
      mode: 'errors',
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
    if (!kb3d) {
      card.remove();
      return;
    }

    card.querySelectorAll('[data-error-map-mode]').forEach((button) => {
      button.addEventListener('click', () => {
        errorMapMode = button.dataset.errorMapMode;
        card.querySelectorAll('[data-error-map-mode]').forEach((toggle) => {
          const active = toggle === button;
          toggle.classList.toggle('active', active);
          toggle.setAttribute('aria-pressed', String(active));
        });
        updateResultsKeyboard();
      });
    });
    updateResultsKeyboard();
  }

  function renderResults(attempt, isNewPb = false, wordSpeeds = []) {
    disposeResultsKeyboard();
    runErrorMap = attempt.errorsByChar || {};
    errorMapMode = 'run';
    const topErrors = getTopErrors(attempt.errorsByChar, 5);
    const errorsHtml = topErrors.length > 0
      ? `<div class="error-chips">${topErrors.map(([ch, count]) =>
        `<span class="error-chip"><strong>${formatErrorChar(ch)}</strong> - ${count}</span>`
      ).join('')}</div>`
      : '<p class="empty-state">No mistyped letters in this run.</p>';

    const topSlowKeys = Object.entries(state.keyIntervals)
      .map(([k, arr]) => [k, Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const topSlowBigrams = Object.entries(state.bigramIntervals)
      .map(([k, arr]) => [k, Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const slowKeysHtml = topSlowKeys.length > 0
      ? `<div class="error-chips">${topSlowKeys.map(([ch, ms]) => `<span class="error-chip"><strong>${formatErrorChar(ch)}</strong> - ${ms}ms</span>`).join('')}</div>`
      : '<p class="empty-state">No data yet. Type something, we\'re watching.</p>';

    const slowBigramsHtml = topSlowBigrams.length > 0
      ? `<div class="error-chips">${topSlowBigrams.map(([bg, ms]) => `<span class="error-chip"><strong>${bg}</strong> - ${ms}ms</span>`).join('')}</div>`
      : '<p class="empty-state">No data yet. Type something, we\'re watching.</p>';

    const prevAttempts = loadAttempts();
    const prevSame = prevAttempts.filter((a) => a && typeof a.wpm === 'number');
    const prevLast = prevSame.length ? prevSame[prevSame.length - 1] : null;
    const avgWpm = prevSame.length ? Math.round(prevSame.reduce((s, a) => s + a.wpm, 0) / prevSame.length) : 0;
    const prevBestStreak = prevSame.reduce((m, a) => Math.max(m, a.longestStreak || 0), 0);

    const wpmDelta = prevLast ? attempt.wpm - prevLast.wpm : null;
    const accDelta = prevLast ? attempt.accuracy - prevLast.accuracy : null;
    const wpmDeltaHtml = wpmDelta === null ? '' : `<span class="delta-chip ${wpmDelta >= 0 ? 'up' : 'down'}">${wpmDelta >= 0 ? '▲ +' : '▼ '}${wpmDelta} WPM</span>`;
    const accDeltaHtml = accDelta === null ? '' : `<span class="delta-chip ${accDelta >= 0 ? 'up' : 'down'}">${accDelta >= 0 ? '▲ +' : '▼ '}${accDelta}%</span>`;

    const grade = getGradeStamp(attempt.wpm, attempt.accuracy, avgWpm);

    let winText = 'Solid baseline run — keep building momentum.';
    if (isNewPb) winText = `New personal best at ${attempt.wpm} WPM!`;
    else if (attempt.longestStreak > prevBestStreak) winText = `New best streak of ${attempt.longestStreak} clean characters!`;
    else if (attempt.accuracy > (prevSame.length ? prevSame.reduce((s, a) => s + (a.accuracy || 0), 0) / prevSame.length : 0)) {
      winText = `Accuracy (${attempt.accuracy}%) beat your personal average.`;
    }

    const topLeak = topErrors[0];
    const leakHtml = topLeak
      ? `<p class="empty-state" style="margin:0 0 0.75rem;">Most mistyped: <strong style="color:var(--error);">${formatErrorChar(topLeak[0])}</strong> (${topLeak[1]}x). Slow down slightly before "${formatErrorChar(topLeak[0])}".</p><button type="button" class="btn" id="practice-leak-btn">PRACTICE THIS KEY</button>`
      : '<p class="empty-state" style="margin:0;">NO LEAKS. SUSPICIOUSLY CLEAN.</p>';

    const pbHtml = isNewPb ? '<div class="pb-banner">★ New Personal Best!</div>' : '';
    const chartHtml = wordSpeeds.length > 0
      ? '<h2 class="section-title">Speed Per Word (WPM)</h2><div class="word-chart-wrap"><canvas id="word-speed-chart"></canvas></div>'
      : '';

    resultsEl.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
        <div class="grade-stamp">${grade}</div>
        ${pbHtml}
        <button type="button" class="btn" id="share-card-btn">Share Result Card</button>
      </div>
      <div class="results-grid">
        <div class="stat-box stagger-card" style="animation-delay:0ms">
          <div class="stat-label">Net WPM</div>
          <div class="stat-value"><span id="res-wpm-val">0</span>${wpmDeltaHtml}</div>
        </div>
        <div class="stat-box stagger-card" style="animation-delay:70ms">
          <div class="stat-label">Accuracy</div>
          <div class="stat-value"><span id="res-acc-val">0%</span>${accDeltaHtml}</div>
        </div>
        <div class="stat-box stagger-card" style="animation-delay:140ms">
          <div class="stat-label">Longest Streak</div>
          <div class="stat-value"><span id="res-streak-val">0</span></div>
        </div>
      </div>
      <div class="win-leak-grid">
        <div class="wl-card win stagger-card" style="animation-delay:210ms">
          <h2 class="section-title" style="margin-bottom:0.5rem;">WIN</h2>
          <p class="empty-state" style="margin:0;">${winText}</p>
        </div>
        <div class="wl-card leak stagger-card" style="animation-delay:280ms">
          <h2 class="section-title" style="margin-bottom:0.5rem;color:var(--error);">LEAK</h2>
          ${leakHtml}
        </div>
      </div>
      ${chartHtml}
      <div class="analytics-grid">
        <div>
          <h2 class="section-title">Most Mistyped Letters</h2>
          ${errorsHtml}
        </div>
      </div>
      <section class="glass-card error-map-card" id="error-map-card">
        <div class="error-map-header">
          <h2 class="section-title" style="margin:0;">3D // ERROR MAP</h2>
          <div class="error-map-toggle" role="group" aria-label="Error map data">
            <button type="button" class="btn active" data-error-map-mode="run" aria-pressed="true">THIS RUN</button>
            <button type="button" class="btn" data-error-map-mode="all" aria-pressed="false">ALL TIME</button>
          </div>
        </div>
        <div class="error-map-canvas" id="results-keyboard-3d" role="img" aria-label="No errors this run"></div>
      </section>
      <div class="analytics-grid">
        <div>
          <h2 class="section-title">Slowest Keys</h2>
          ${slowKeysHtml}
        </div>
        <div>
          <h2 class="section-title">Slowest Letter Pairs</h2>
          ${slowBigramsHtml}
        </div>
      </div>
    `;
    animateCountUp(document.getElementById('res-wpm-val'), attempt.wpm);
    animateCountUp(document.getElementById('res-acc-val'), attempt.accuracy, '%');
    animateCountUp(document.getElementById('res-streak-val'), attempt.longestStreak);
    const leakBtn = document.getElementById('practice-leak-btn');
    if (leakBtn && topLeak) leakBtn.addEventListener('click', () => startWeakKeyPractice(topLeak[0]));
    const shareBtn = document.getElementById('share-card-btn');
    if (shareBtn) shareBtn.addEventListener('click', () => exportShareCard(attempt));
    resultsEl.classList.remove('hidden');
    if (wordSpeeds.length > 0) {
      renderWordSpeedChart(wordSpeeds);
    }
    mountResultsKeyboard();
  }

  function renderHistory() {
    const attempts = loadAttempts();
    const recent = attempts.slice(-10).reverse();

    allTimeErrorMap = {};
    attempts.forEach((att) => {
      if (!att || typeof att.errorsByChar !== 'object' || !att.errorsByChar) return;
      Object.entries(att.errorsByChar).forEach(([ch, count]) => {
        allTimeErrorMap[ch] = (allTimeErrorMap[ch] || 0) + count;
      });
    });
    const topOverall = getTopErrors(allTimeErrorMap, 5);

    const headerHtml = `
      <div class="history-header">
        <h2 class="section-title" style="margin:0;">Recent Attempts (Last 10)</h2>
        ${attempts.length > 0 ? '<button type="button" class="btn btn-danger" id="clear-history-btn">Clear history</button>' : ''}
      </div>
    `;

    let tableHtml = '<p class="empty-state">No data yet. Type something, we\'re watching.</p>';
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
          updateResultsKeyboard();
        }
      });
    }
  }

  function handleMobileTypingInput(event) {
    const input = event.currentTarget;
    if (!event.inputType || event.inputType.startsWith('insert')) {
      const text = typeof event.data === 'string' ? event.data : input.value;
      for (const key of text) {
        handleKeydown(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
      }
    }
    input.value = '';
  }

  function handleKeydown(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
      return;
    }
    if (profileModalOpen) return;
    if (state.paused) {
      resumeTest();
      return;
    }
    if (e.key === '?' && state.startTime === null) {
      e.preventDefault();
      openShortcutCheatSheet();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      resetTest();
      return;
    }

    if (state.paused) return;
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
      setFocusLocked(true);
      startGhostReplay();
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

    const delta = state.lastKeyTime ? Math.round(now - state.lastKeyTime) : 0;
    state.lastKeyTime = now;
    state.keystrokeDeltas.push(delta);
    if (delta > 0 && delta < 2500) {
      const expKey = currentNode.expected.toLowerCase();
      if (!state.keyIntervals[expKey]) state.keyIntervals[expKey] = [];
      state.keyIntervals[expKey].push(delta);
      if (state.cursor > 0 && state.charNodes[state.cursor - 1]) {
        const prevCh = state.charNodes[state.cursor - 1].expected.toLowerCase();
        if (prevCh !== ' ' && expKey !== ' ') {
          const pair = prevCh + expKey;
          if (!state.bigramIntervals[pair]) state.bigramIntervals[pair] = [];
          state.bigramIntervals[pair].push(delta);
        }
      }
    }

    state.totalKeystrokes += 1;
    const isCorrect = e.key === currentNode.expected;
    playKeyClick(isCorrect);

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
    if (kb3d) kb3d.refreshTheme();

    if (state.startTime) {
      const mins = (performance.now() - state.startTime) / 60000;
      const firstWordLength = state.words[0]?.length ?? 0;
      const hasCompletedFirstWord = firstWordLength > 0 && state.cursor >= firstWordLength;
      const liveWpm = hasCompletedFirstWord && mins > 0
        ? Math.round((state.correctKeystrokes / 5) / mins)
        : null;
      const liveAcc = calculateAccuracy(state.correctKeystrokes, state.totalKeystrokes);
      if (hudWpmEl) hudWpmEl.textContent = liveWpm === null ? '--' : String(liveWpm);
      if (hudAccEl) hudAccEl.textContent = `${liveAcc}%`;
      if (state.timeMode === 'words' && hudTimeEl) {
        hudTimeEl.textContent = `${Math.floor((performance.now() - state.startTime) / 1000)}s`;
      }
      if (state.settings.showLiveWpm && liveWpmEl) {
        liveWpmEl.textContent = liveWpm === null ? '-- WPM' : `${liveWpm} WPM`;
      }
    }

    if (state.cursor >= state.charNodes.length) {
      finishTest();
    }
  }

  function resetTest() {
    disposeResultsKeyboard();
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
    state.paused = false;
    state.lastKeyTime = null;
    state.keystrokeDeltas = [];
    state.keyIntervals = {};
    state.bigramIntervals = {};
    stopGhostReplay();
    state.ghostDeltas = [];
    state.ghostCursor = 0;
    setFocusLocked(false);
    if (typingStageEl) typingStageEl.classList.remove('is-paused');
    if (pauseOverlayEl) pauseOverlayEl.classList.add('hidden');

    if (state.timeMode !== 'words') {
      state.remainingSeconds = Number(state.timeMode);
      timerEl.textContent = `${state.remainingSeconds}s`;
      timerEl.classList.remove('hidden');
      if (hudTimeEl) hudTimeEl.textContent = `${state.remainingSeconds}s`;
    } else {
      timerEl.classList.add('hidden');
      if (hudTimeEl) hudTimeEl.textContent = '0s';
    }

    if (hudWpmEl) hudWpmEl.textContent = '--';
    if (hudAccEl) hudAccEl.textContent = '100%';
    if (hudAvgWpmEl) {
      const prev = loadAttempts();
      const avg = prev.length > 0 ? Math.round(prev.reduce((s, a) => s + (a.wpm || 0), 0) / prev.length) : 0;
      hudAvgWpmEl.textContent = String(avg);
    }

    if (liveWpmEl) {
      liveWpmEl.textContent = '-- WPM';
    }
    resultsEl.classList.add('hidden');
    resultsEl.innerHTML = '';
    historyEl.classList.add('hidden');
    renderPassage();
    applySettings();
  }

  function runStartupSequence() {
    const headerTitle = document.querySelector('.header .title');
    const overlay = document.createElement('div');
    overlay.className = 'startup-overlay';

    const logo = document.createElement('h1');
    logo.className = 'startup-logo';
    logo.innerHTML = 'NeoType <span>// NeoFast</span>';

    const barTrack = document.createElement('div');
    barTrack.className = 'startup-bar-track';
    const barFill = document.createElement('div');
    barFill.className = 'startup-bar-fill';
    barTrack.appendChild(barFill);

    overlay.append(logo, barTrack);
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        barFill.style.width = '100%';
      });
    });

    setTimeout(() => {
      barTrack.style.opacity = '0';
      if (headerTitle) {
        const from = logo.getBoundingClientRect();
        const to = headerTitle.getBoundingClientRect();
        const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
        const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
        const scale = to.width / (from.width || 1);
        logo.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
      }
      overlay.classList.add('fade-out');
      setTimeout(() => overlay.remove(), 520);
    }, 700);
  }

  function init() {
    injectStyles();
    buildAppShell();
    initializePointerGlow();
    resetTest();
    renderHistory();
    runStartupSequence();

    document.addEventListener('keydown', (event) => {
      const mobileInputCharacter = event.target === mobileTypingInputEl
        && event.key.length === 1
        && !event.ctrlKey
        && !event.altKey
        && !event.metaKey;
      if (!mobileInputCharacter) handleKeydown(event);
    });
    window.addEventListener('resize', updateCaretPosition);
    window.addEventListener('pagehide', disposeResultsKeyboard);
    window.addEventListener('blur', pauseTest);
    let mouseMoveTimer;
    window.addEventListener('mousemove', () => {
      if (!document.body.classList.contains('focus-locked')) return;
      clearTimeout(mouseMoveTimer);
      mouseMoveTimer = setTimeout(() => setFocusLocked(false), 120);
    });
  }

  init();
})();
