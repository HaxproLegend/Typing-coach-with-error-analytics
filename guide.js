(() => {
  'use strict';

  const CSS = `
    :root {
      --bg: #0a0a0a;
      --surface: #111111;
      --border: #222222;
      --accent: #e8ff00;
      --error: #ff4d00;
      --glow-rgb: 232, 255, 0;
      --dim: #666666;
      --text: #f0f0f0;
      --font: 'JetBrains Mono', 'Fira Code', ui-monospace, Menlo, Consolas, monospace;
      --f-pinky: #ff2a85;
      --f-ring: #ff9e00;
      --f-middle: #00e5ff;
      --f-index: #e8ff00;
      --f-thumb: #00ffa3;
    }

    *, *::before, *::after { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font);
      -webkit-font-smoothing: antialiased;
      cursor: crosshair;
    }

    body {
      background-image:
        radial-gradient(ellipse 65% 40% at 50% 0%, rgba(var(--glow-rgb), 0.06), transparent 70%),
        linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
      background-size: 100% 100%, 40px 40px, 40px 40px;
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
      max-width: 960px;
      margin: 0 auto;
      padding: 2.5rem 1.25rem 4rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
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
      text-transform: uppercase;
      letter-spacing: -0.02em;
    }

    .title span {
      color: var(--accent);
      text-shadow: 0 0 12px rgba(232, 255, 0, 0.3);
    }

    .btn {
      display: inline-block;
      text-decoration: none;
      background: var(--surface);
      color: var(--accent);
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

    .btn:hover {
      background: var(--accent);
      color: var(--bg);
      transform: translate(4px, 4px);
      box-shadow: 0 0 0 var(--accent);
    }

    .card {
      background: var(--surface);
      border: 2px solid var(--border);
      border-radius: 0;
      padding: 1.75rem;
      box-shadow: 4px 4px 0 var(--accent);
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

    .finger-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 1.25rem;
      font-size: 0.78rem;
    }

    .legend-item {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.35rem 0.65rem;
      background: var(--bg);
      border: 1px solid var(--border);
    }

    .legend-dot {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }

    .keyboard {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      user-select: none;
    }

    .hidden {
      display: none !important;
    }

    .keyboard3d-panel {
      position: relative;
      margin: 0 0 1.25rem;
      padding: 0.75rem;
      background: var(--bg);
      border: 1px solid var(--border);
    }

    .keyboard3d-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin-bottom: 0.65rem;
      color: var(--dim);
      font-size: 0.7rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }

    .keyboard3d-canvas {
      position: relative;
      height: 300px;
      overflow: hidden;
    }

    .kb-row {
      display: flex;
      justify-content: center;
      gap: 0.4rem;
      flex-wrap: wrap;
    }

    .key {
      min-width: 42px;
      height: 44px;
      padding: 0 0.5rem;
      background: var(--bg);
      border: 1px solid var(--border);
      border-bottom-width: 3px;
      border-radius: 2px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text);
      position: relative;
      transition: transform 120ms ease, box-shadow 120ms ease, background 120ms ease;
    }

    .key.space {
      min-width: 240px;
    }

    .key.home-bump::after {
      content: '';
      width: 10px;
      height: 2px;
      background: var(--accent);
      position: absolute;
      bottom: 4px;
    }

    .key[data-finger="pinky"] { border-bottom-color: var(--f-pinky); }
    .key[data-finger="ring"] { border-bottom-color: var(--f-ring); }
    .key[data-finger="middle"] { border-bottom-color: var(--f-middle); }
    .key[data-finger="index"] { border-bottom-color: var(--f-index); }
    .key[data-finger="thumb"] { border-bottom-color: var(--f-thumb); }

    .key.active {
      background: var(--accent);
      color: var(--bg);
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(232, 255, 0, 0.45);
      animation: keyPulse 1s ease-in-out infinite alternate;
      transform: translateY(-2px);
    }

    .key.flash-ok {
      background: var(--accent) !important;
      color: var(--bg) !important;
    }

    .key.flash-err {
      background: #ff1f2d !important;
      color: #fff !important;
      border-color: #ff1f2d !important;
      box-shadow: 0 0 0 3px #ff1f2d, 0 0 16px #ff1f2d;
      transition: none !important;
      animation: keyShake 220ms ease;
    }

    .key.dimmed {
      opacity: 0.25;
    }

    @keyframes keyPulse {
      from { box-shadow: 0 0 0 2px var(--accent); }
      to { box-shadow: 0 0 0 5px rgba(232, 255, 0, 0.25); }
    }

    @keyframes keyShake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-4px); }
      75% { transform: translateX(4px); }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }

    .drill-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 1.25rem;
    }

    .drill-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .tab-btn {
      background: var(--bg);
      color: var(--dim);
      border: 1px solid var(--border);
      padding: 0.45rem 0.8rem;
      font-family: var(--font);
      font-size: 0.74rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      cursor: pointer;
    }

    .tab-btn.active {
      color: var(--accent);
      border-color: var(--accent);
    }

    .drill-prompt {
      font-size: clamp(1.2rem, 2.5vw, 1.55rem);
      line-height: 1.7;
      letter-spacing: 0.04em;
      padding: 1.25rem;
      background: var(--bg);
      border: 1px solid var(--border);
      margin-bottom: 1rem;
      word-break: break-word;
    }

    .d-char { color: var(--dim); }
    .d-char.ok { color: var(--accent); text-shadow: 0 0 8px rgba(232, 255, 0, 0.35); }
    .d-char.err { color: var(--error); text-decoration: underline; }
    .d-char.cur {
      border-bottom: 2px solid var(--accent);
      color: var(--text);
    }

    .drill-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 1.5rem;
      font-size: 0.85rem;
      color: var(--dim);
    }

    .drill-stats strong {
      color: var(--accent);
    }

    .tips-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 1rem;
    }

    .tip-box {
      background: var(--bg);
      border: 1px solid var(--border);
      padding: 1.1rem;
    }

    .tip-box h3 {
      margin: 0 0 0.5rem;
      font-size: 0.85rem;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .tip-box p {
      margin: 0;
      font-size: 0.8rem;
      line-height: 1.6;
      color: var(--dim);
    }
  `;

  const ROWS = [
    [
      { k: 'q', f: 'pinky', h: 'Left Pinky' }, { k: 'w', f: 'ring', h: 'Left Ring' },
      { k: 'e', f: 'middle', h: 'Left Middle' }, { k: 'r', f: 'index', h: 'Left Index' },
      { k: 't', f: 'index', h: 'Left Index' }, { k: 'y', f: 'index', h: 'Right Index' },
      { k: 'u', f: 'index', h: 'Right Index' }, { k: 'i', f: 'middle', h: 'Right Middle' },
      { k: 'o', f: 'ring', h: 'Right Ring' }, { k: 'p', f: 'pinky', h: 'Right Pinky' }
    ],
    [
      { k: 'a', f: 'pinky', h: 'Left Pinky' }, { k: 's', f: 'ring', h: 'Left Ring' },
      { k: 'd', f: 'middle', h: 'Left Middle' }, { k: 'f', f: 'index', h: 'Left Index', bump: true },
      { k: 'g', f: 'index', h: 'Left Index' }, { k: 'h', f: 'index', h: 'Right Index' },
      { k: 'j', f: 'index', h: 'Right Index', bump: true }, { k: 'k', f: 'middle', h: 'Right Middle' },
      { k: 'l', f: 'ring', h: 'Right Ring' }, { k: ';', f: 'pinky', h: 'Right Pinky' }
    ],
    [
      { k: 'z', f: 'pinky', h: 'Left Pinky' }, { k: 'x', f: 'ring', h: 'Left Ring' },
      { k: 'c', f: 'middle', h: 'Left Middle' }, { k: 'v', f: 'index', h: 'Left Index' },
      { k: 'b', f: 'index', h: 'Left Index' }, { k: 'n', f: 'index', h: 'Right Index' },
      { k: 'm', f: 'index', h: 'Right Index' }, { k: ',', f: 'middle', h: 'Right Middle' },
      { k: '.', f: 'ring', h: 'Right Ring' }, { k: '/', f: 'pinky', h: 'Right Pinky' }
    ],
    [
      { k: ' ', label: 'SPACE', f: 'thumb', h: 'Either Thumb' }
    ]
  ];

  const DRILLS = {
    homerow: {
      name: '1. Home Row',
      text: 'asdf jkl; asdf jkl; fjdk slaj ghfj dksla; asdf jkl; fjdk slaj'
    },
    toprow: {
      name: '2. Top Row Reach',
      text: 'qwer uiop qwer uiop tyru eiot qwer uiop rtyu ioqp wery uio'
    },
    bottomrow: {
      name: '3. Bottom Row',
      text: 'zxcv m,./ bnmv cxza zxcv m,./ vbnm cxz, ./mn bvcx zxcv'
    },
    bigrams: {
      name: '4. Speed Bigrams',
      text: 'the he in er an re on at en nd ti es or te of ed is it al ar st'
    }
  };

  const THEME_STORAGE_KEY = 'typingCoachTheme';
  const THEMES = {
    acid: { name: 'Acid Yellow', accent: '#e8ff00', error: '#ff4d00', rgb: '232, 255, 0' },
    mint: { name: 'Cyber Mint', accent: '#00ffa3', error: '#ff2e63', rgb: '0, 255, 163' },
    cyan: { name: 'Electric Cyan', accent: '#00e5ff', error: '#ff3b6b', rgb: '0, 229, 255' },
    magenta: { name: 'Hot Magenta', accent: '#ff2a85', error: '#ff9e00', rgb: '255, 42, 133' },
    violet: { name: 'Solar Violet', accent: '#b829ff', error: '#ff4d00', rgb: '184, 41, 255' }
  };

  const GUIDE_PROGRESS_KEY = 'neotypeGuideProgress';

  function loadGuideProgress() {
    try {
      const raw = localStorage.getItem(GUIDE_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function markDrillDone(key) {
    try {
      const p = loadGuideProgress();
      p[key] = true;
      localStorage.setItem(GUIDE_PROGRESS_KEY, JSON.stringify(p));
    } catch {
      // Ignore storage errors
    }
  }

  function applySavedTheme() {
    let key = 'acid';
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && THEMES[saved]) key = saved;
    } catch {
      // Ignore storage errors
    }
    const t = THEMES[key];
    const root = document.documentElement.style;
    root.setProperty('--accent', t.accent);
    root.setProperty('--error', t.error);
    root.setProperty('--glow-rgb', t.rgb);
  }

  let activeDrillKey = 'homerow';
  let cursor = 0;
  let startTime = null;
  let reps = 0;
  let correctKeys = 0;
  let totalKeys = 0;

  let keyElements = new Map();
  let promptEl;
  let fingerHintEl;
  let statsEl;
  let guideKeyboard3d = null;
  let keyboard3dPanel;
  let keyboardEl;

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function buildPage() {
    const grain = document.createElement('div');
    grain.className = 'grain-overlay';
    document.body.appendChild(grain);

    const root = document.getElementById('guide-app');
    const container = document.createElement('div');
    container.className = 'container';

    const header = document.createElement('header');
    header.className = 'header';
    header.innerHTML = `
      <h1 class="title">NeoType <span>// NeoFast</span></h1>
      <a class="btn" href="index.html">BACK TO TEST</a>
    `;

    const kbCard = document.createElement('section');
    kbCard.className = 'card';
    kbCard.innerHTML = `
      <h2 class="section-title">Hand Placement &amp; Finger Map</h2>
      <div class="finger-legend">
        <span class="legend-item" data-finger="pinky"><span class="legend-dot" style="background:var(--f-pinky)"></span>Pinky</span>
        <span class="legend-item" data-finger="ring"><span class="legend-dot" style="background:var(--f-ring)"></span>Ring</span>
        <span class="legend-item" data-finger="middle"><span class="legend-dot" style="background:var(--f-middle)"></span>Middle</span>
        <span class="legend-item" data-finger="index"><span class="legend-dot" style="background:var(--f-index)"></span>Index (F &amp; J bumps)</span>
        <span class="legend-item" data-finger="thumb"><span class="legend-dot" style="background:var(--f-thumb)"></span>Thumb (Space)</span>
      </div>
      <div id="finger-hint" style="margin-bottom:1rem;font-size:0.85rem;color:var(--accent);"></div>
    `;

    const kbEl = document.createElement('div');
    kbEl.className = 'keyboard';
    keyboardEl = kbEl;
    ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'kb-row';
      row.forEach((item) => {
        const keyEl = document.createElement('div');
        keyEl.className = 'key' + (item.k === ' ' ? ' space' : '') + (item.bump ? ' home-bump' : '');
        keyEl.dataset.finger = item.f;
        keyEl.title = item.h;
        keyEl.textContent = item.label || item.k.toUpperCase();
        keyElements.set(item.k, { el: keyEl, hand: item.h });
        rowEl.appendChild(keyEl);
      });
      kbEl.appendChild(rowEl);
    });

    const keyboard3dPanelEl = document.createElement('div');
    keyboard3dPanelEl.className = 'keyboard3d-panel';
    keyboard3dPanelEl.innerHTML = `
      <div class="keyboard3d-controls">
        <span>3D / 2D Keyboard</span>
        <div class="drill-tabs">
          <button type="button" class="tab-btn active" data-keyboard-view="3d">3D</button>
          <button type="button" class="tab-btn" data-keyboard-view="2d">2D</button>
        </div>
      </div>
      <div class="keyboard3d-canvas" id="guide-keyboard-3d" role="img" aria-label="Interactive 3D keyboard"></div>
    `;
    keyboard3dPanel = keyboard3dPanelEl;
    keyboard3dPanelEl.querySelectorAll('[data-keyboard-view]').forEach((button) => {
      button.addEventListener('click', () => {
        if (!guideKeyboard3d) return;
        const show3d = button.dataset.keyboardView === '3d';
        keyboard3dPanelEl.querySelectorAll('[data-keyboard-view]').forEach((toggle) => {
          const active = toggle === button;
          toggle.classList.toggle('active', active);
          toggle.setAttribute('aria-pressed', String(active));
        });
        document.getElementById('guide-keyboard-3d').classList.toggle('hidden', !show3d);
        keyboardEl.classList.toggle('hidden', show3d);
        if (show3d) guideKeyboard3d.resize();
      });
    });
    kbCard.append(keyboard3dPanelEl, kbEl);

    const drillCard = document.createElement('section');
    drillCard.className = 'card';
    drillCard.innerHTML = `<h2 class="section-title">Muscle Memory Drills</h2>`;

    const drillControls = document.createElement('div');
    drillControls.className = 'drill-controls';

    const tabsEl = document.createElement('div');
    tabsEl.className = 'drill-tabs';
    const progress = loadGuideProgress();
    Object.entries(DRILLS).forEach(([key, d]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab-btn' + (key === activeDrillKey ? ' active' : '');
      btn.dataset.drill = key;
      btn.textContent = d.name + (progress[key] ? ' ✓' : '');
      btn.addEventListener('click', () => {
        activeDrillKey = key;
        tabsEl.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        btn.blur();
        resetDrill();
      });
      tabsEl.appendChild(btn);
    });

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn';
    resetBtn.textContent = 'Reset Drill';
    resetBtn.addEventListener('click', () => {
      resetBtn.blur();
      resetDrill();
    });

    drillControls.append(tabsEl, resetBtn);

    promptEl = document.createElement('div');
    promptEl.className = 'drill-prompt';

    statsEl = document.createElement('div');
    statsEl.className = 'drill-stats';

    drillCard.append(drillControls, promptEl, statsEl);

    const tipsCard = document.createElement('section');
    tipsCard.className = 'card';
    tipsCard.innerHTML = `
      <h2 class="section-title">4 Rules for Dramatic Speed Gains</h2>
      <div class="tips-grid">
        <div class="tip-box">
          <h3>1. Home Row Anchor</h3>
          <p>Rest left fingers on A-S-D-F and right fingers on J-K-L-;. Feel the tactile bumps on F and J without looking down.</p>
        </div>
        <div class="tip-box">
          <h3>2. Return After Reach</h3>
          <p>After pressing a top or bottom row key, snap your finger back to the home row immediately to keep your bearings.</p>
        </div>
        <div class="tip-box">
          <h3>3. Accuracy Builds Speed</h3>
          <p>Type at 97%+ accuracy first. Hesitation and backspacing destroy rhythm; clean muscle memory naturally accelerates.</p>
        </div>
        <div class="tip-box">
          <h3>4. Read Ahead</h3>
          <p>Keep your eyes 1–2 words ahead of your fingers so your brain queues the next bigram while your hands finish the current one.</p>
        </div>
      </div>
    `;

    container.append(header, kbCard, drillCard, tipsCard);
    root.appendChild(container);
    fingerHintEl = document.getElementById('finger-hint');

    kbCard.querySelectorAll('.legend-item[data-finger]').forEach((item) => {
      item.addEventListener('mouseenter', () => {
        const f = item.dataset.finger;
        if (guideKeyboard3d) guideKeyboard3d.highlightFinger(f);
        kbEl.querySelectorAll('.key').forEach((k) => {
          k.classList.toggle('dimmed', k.dataset.finger !== f);
        });
      });
      item.addEventListener('mouseleave', () => {
        if (guideKeyboard3d) guideKeyboard3d.highlightFinger(null);
        kbEl.querySelectorAll('.key').forEach((k) => k.classList.remove('dimmed'));
      });
    });
  }

  function mountGuideKeyboard3D() {
    const host = document.getElementById('guide-keyboard-3d');
    if (!host || typeof window.THREE === 'undefined' || !window.NeoKeyboard3D) {
      keyboard3dPanel.classList.add('hidden');
      keyboardEl.classList.remove('hidden');
      return;
    }
    guideKeyboard3d = window.NeoKeyboard3D.mount(host, {
      mode: 'guide',
      layout: ROWS,
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
    if (!guideKeyboard3d) {
      keyboard3dPanel.classList.add('hidden');
      keyboardEl.classList.remove('hidden');
      return;
    }
    keyboardEl.classList.add('hidden');
    keyboard3dPanel.querySelector('[data-keyboard-view="3d"]').setAttribute('aria-pressed', 'true');
    keyboard3dPanel.querySelector('[data-keyboard-view="2d"]').setAttribute('aria-pressed', 'false');
  }

  function renderDrill() {
    const text = DRILLS[activeDrillKey].text;
    promptEl.innerHTML = '';
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      span.className = 'd-char' + (i === cursor ? ' cur' : '');
      span.textContent = text[i];
      promptEl.appendChild(span);
    }
    highlightExpectedKey();
    updateStats();
  }

  function highlightExpectedKey() {
    keyElements.forEach(({ el }) => el.classList.remove('active'));
    const text = DRILLS[activeDrillKey].text;
    const expected = text[cursor];
    if (!expected) return;
    const entry = keyElements.get(expected.toLowerCase());
    if (entry) {
      entry.el.classList.add('active');
      if (guideKeyboard3d) guideKeyboard3d.setActiveKey(expected, entry.el.dataset.finger);
      fingerHintEl.textContent = `Next key: "${expected === ' ' ? 'SPACE' : expected.toUpperCase()}" → Use ${entry.hand}`;
    }
  }

  function updateStats() {
    const elapsedMins = startTime ? (performance.now() - startTime) / 60000 : 0;
    const wpm = elapsedMins > 0 ? Math.round((correctKeys / 5) / elapsedMins) : 0;
    const acc = totalKeys > 0 ? Math.round((correctKeys / totalKeys) * 100) : 100;
    statsEl.innerHTML = `
      <span>Reps Completed: <strong>${reps}</strong></span>
      <span>Drill WPM: <strong>${wpm}</strong></span>
      <span>Accuracy: <strong>${acc}%</strong></span>
    `;
  }

  function resetDrill() {
    cursor = 0;
    startTime = null;
    correctKeys = 0;
    totalKeys = 0;
    if (guideKeyboard3d) guideKeyboard3d.setActiveKey(null, null);
    renderDrill();
  }

  function handleKeydown(e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === ' ') e.preventDefault();
    if (e.key.length !== 1) return;

    if (!startTime) startTime = performance.now();
    const text = DRILLS[activeDrillKey].text;
    const expected = text[cursor];
    const isCorrect = e.key === expected;
    const spans = promptEl.querySelectorAll('.d-char');
    totalKeys += 1;
    if (guideKeyboard3d) guideKeyboard3d.pressKey(e.key, isCorrect);

    if (isCorrect) {
      correctKeys += 1;
      const hitEntry = keyElements.get(expected.toLowerCase());
      if (hitEntry) {
        hitEntry.el.classList.add('flash-ok');
        setTimeout(() => hitEntry.el.classList.remove('flash-ok'), 150);
      }
      spans[cursor].classList.remove('cur', 'err');
      spans[cursor].classList.add('ok');
      cursor += 1;
      if (cursor >= text.length) {
        reps += 1;
        markDrillDone(activeDrillKey);
        const tab = document.querySelector(`.tab-btn[data-drill="${activeDrillKey}"]`);
        if (tab && !tab.textContent.includes('✓')) tab.textContent += ' ✓';
        cursor = 0;
        renderDrill();
        return;
      }
      spans[cursor].classList.add('cur');
      highlightExpectedKey();
    } else {
      spans[cursor].classList.add('err');
      const hitEntry = keyElements.get(e.key.toLowerCase());
      if (hitEntry) {
        hitEntry.el.classList.add('flash-err');
        setTimeout(() => hitEntry.el.classList.remove('flash-err'), 300);
      }
    }
    updateStats();
  }

  applySavedTheme();
  injectStyles();
  buildPage();
  mountGuideKeyboard3D();
  renderDrill();
  document.addEventListener('keydown', handleKeydown);
  window.addEventListener('pagehide', () => {
    if (guideKeyboard3d) {
      guideKeyboard3d.dispose();
      guideKeyboard3d = null;
    }
  });
})();
