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

  const STORAGE_KEY = 'typingCoachAttempts';
  const PASSAGE_WORD_COUNT = 25;

  const CSS = `
    :root {
      --bg: #050505;
      --surface: #0c0c0f;
      --dim: #4a4a55;
      --text: #e6e6ee;
      --neon: #00ffa3;
      --error: #ff2e63;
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
    }

    body {
      background-image:
        radial-gradient(ellipse 65% 40% at 50% 0%, rgba(0, 255, 163, 0.08), transparent 70%),
        radial-gradient(circle at 50% 50%, transparent 45%, rgba(0, 0, 0, 0.85) 100%);
      background-attachment: fixed;
    }

    .grain-overlay {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
      opacity: 0.07;
      mix-blend-mode: overlay;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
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
    }

    .title {
      margin: 0;
      font-size: clamp(1.1rem, 2.5vw, 1.45rem);
      font-weight: 600;
      letter-spacing: -0.02em;
      color: var(--text);
    }

    .title span {
      color: var(--neon);
      text-shadow: 0 0 12px rgba(0, 255, 163, 0.35);
    }

    .controls {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .hint {
      font-size: 0.78rem;
      color: var(--dim);
    }

    .hint kbd {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 5px;
      padding: 0.15rem 0.4rem;
      color: var(--text);
      font-family: var(--font);
      font-size: 0.75rem;
    }

    .btn {
      background: rgba(12, 12, 15, 0.85);
      color: var(--neon);
      border: 1px solid rgba(0, 255, 163, 0.35);
      border-radius: 10px;
      padding: 0.5rem 1rem;
      font-family: var(--font);
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 180ms ease, box-shadow 180ms ease, transform 150ms ease, border-color 180ms ease;
      box-shadow: 0 0 12px rgba(0, 255, 163, 0.12);
    }

    .btn:hover {
      background: rgba(0, 255, 163, 0.1);
      border-color: var(--neon);
      box-shadow: 0 0 20px rgba(0, 255, 163, 0.35);
    }

    .btn:active {
      transform: translateY(1px);
    }

    .btn-danger {
      color: var(--error);
      border-color: rgba(255, 46, 99, 0.35);
      box-shadow: 0 0 10px rgba(255, 46, 99, 0.1);
    }

    .btn-danger:hover {
      background: rgba(255, 46, 99, 0.12);
      border-color: var(--error);
      box-shadow: 0 0 18px rgba(255, 46, 99, 0.35);
    }

    .glass-card {
      background: rgba(12, 12, 15, 0.75);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 14px;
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
      color: var(--neon);
      text-shadow: 0 0 8px rgba(0, 255, 163, 0.38);
    }

    .char.incorrect {
      color: var(--error);
      text-shadow: 0 0 8px rgba(255, 46, 99, 0.45);
      text-decoration: underline;
      text-decoration-color: rgba(255, 46, 99, 0.6);
      text-underline-offset: 4px;
    }

    .caret {
      position: absolute;
      width: 2px;
      background-color: var(--neon);
      box-shadow: 0 0 10px var(--neon), 0 0 20px rgba(0, 255, 163, 0.65);
      border-radius: 2px;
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
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 12px;
      padding: 1.1rem 1.25rem;
    }

    .stat-label {
      font-size: 0.78rem;
      color: var(--dim);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 0.4rem;
    }

    .stat-value {
      font-size: clamp(1.6rem, 3.5vw, 2.2rem);
      font-weight: 700;
      color: var(--neon);
      text-shadow: 0 0 16px rgba(0, 255, 163, 0.45);
    }

    .section-title {
      margin: 0 0 1rem;
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--text);
      letter-spacing: 0.02em;
    }

    .error-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    .error-chip {
      background: rgba(255, 46, 99, 0.08);
      border: 1px solid rgba(255, 46, 99, 0.25);
      border-radius: 8px;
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
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .history-list th {
      color: var(--dim);
      font-weight: 500;
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .history-list td.neon {
      color: var(--neon);
      font-weight: 600;
    }

    .empty-state {
      color: var(--dim);
      font-size: 0.9rem;
      margin: 0.5rem 0;
    }

    .overall-errors {
      margin-top: 1.5rem;
      padding-top: 1.25rem;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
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
    everErroredAt: new Set()
  };

  let passageEl;
  let caretEl;
  let typingStageEl;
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

    const container = document.createElement('div');
    container.className = 'container';

    const header = document.createElement('header');
    header.className = 'header';

    const title = document.createElement('h1');
    title.className = 'title';
    title.innerHTML = 'Typing Coach <span>// Error Analytics</span>';

    const controls = document.createElement('div');
    controls.className = 'controls';

    const hint = document.createElement('span');
    hint.className = 'hint';
    hint.innerHTML = '<kbd>Tab</kbd> to restart';

    const restartBtn = document.createElement('button');
    restartBtn.type = 'button';
    restartBtn.className = 'btn';
    restartBtn.textContent = 'Restart';
    restartBtn.addEventListener('click', () => {
      restartBtn.blur();
      resetTest();
    });

    controls.append(hint, restartBtn);
    header.append(title, controls);

    typingStageEl = document.createElement('section');
    typingStageEl.className = 'glass-card typing-stage';

    passageEl = document.createElement('div');
    passageEl.className = 'passage';

    caretEl = document.createElement('div');
    caretEl.className = 'caret';

    typingStageEl.append(passageEl, caretEl);

    resultsEl = document.createElement('section');
    resultsEl.className = 'glass-card hidden';

    historyEl = document.createElement('section');
    historyEl.className = 'glass-card';

    container.append(header, typingStageEl, resultsEl, historyEl);
    app.appendChild(container);
  }

  function generatePassage() {
    const selected = [];
    for (let i = 0; i < PASSAGE_WORD_COUNT; i++) {
      const idx = Math.floor(Math.random() * WORDS.length);
      selected.push(WORDS[idx]);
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

    const passageRect = passageEl.getBoundingClientRect();
    const charRect = node.el.getBoundingClientRect();

    let left = charRect.left - passageRect.left;
    if (state.cursor >= state.charNodes.length) {
      left = charRect.right - passageRect.left;
    }
    const top = charRect.top - passageRect.top;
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

  function finishTest() {
    if (state.finished) return;
    state.finished = true;
    state.endTime = performance.now();

    const correctChars = state.typed.filter((entry, idx) => entry === state.charNodes[idx].expected).length;
    const wpm = calculateWpm(correctChars, state.startTime, state.endTime);
    const accuracy = calculateAccuracy(state.correctKeystrokes, state.totalKeystrokes);

    const attempt = {
      date: new Date().toISOString(),
      wpm,
      accuracy,
      longestStreak: state.longestStreak,
      errorsByChar: { ...state.errorsByChar }
    };

    saveAttempt(attempt);
    renderResults(attempt);
    renderHistory();
  }

  function renderResults(attempt) {
    const topErrors = getTopErrors(attempt.errorsByChar, 5);
    const errorsHtml = topErrors.length > 0
      ? `<div class="error-chips">${topErrors.map(([ch, count]) =>
          `<span class="error-chip"><strong>${formatErrorChar(ch)}</strong> - ${count}</span>`
        ).join('')}</div>`
      : '<p class="empty-state">No mistyped letters in this run.</p>';

    resultsEl.innerHTML = `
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
      <h2 class="section-title">Most Mistyped Letters</h2>
      ${errorsHtml}
    `;
    resultsEl.classList.remove('hidden');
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

    if (state.startTime === null) {
      state.startTime = performance.now();
    }

    const currentNode = state.charNodes[state.cursor];
    if (!currentNode) return;

    state.totalKeystrokes += 1;
    const isCorrect = e.key === currentNode.expected;

    if (isCorrect) {
      state.correctKeystrokes += 1;
      currentNode.el.classList.add('correct');
      currentNode.el.classList.remove('incorrect');
    } else {
      currentNode.el.classList.add('incorrect');
      currentNode.el.classList.remove('correct');
      recordError(currentNode.expected, state.cursor);
    }

    updateStreak(isCorrect);
    state.typed.push(e.key);
    state.cursor += 1;
    updateCaretPosition();

    if (state.cursor >= state.charNodes.length) {
      finishTest();
    }
  }

  function resetTest() {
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

    resultsEl.classList.add('hidden');
    resultsEl.innerHTML = '';
    renderPassage();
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
