(() => {
  'use strict';

  const SHIFTED_KEYS = {
    '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6',
    '&': '7', '*': '8', '(': '9', ')': '0', '_': '-', '+': '=',
    '{': '[', '}': ']', '|': '\\', ':': ';', '"': "'", '<': ',',
    '>': '.', '?': '/', '~': '`'
  };
  const PRESS_DURATION = 220;
  const PRESS_TRAVEL = 0.18;
  const DEFAULT_LAYOUT = [
    [
      { k: '`', f: 'pinky', h: 'Left Pinky' },
      { k: '1', f: 'pinky', h: 'Left Pinky' }, { k: '2', f: 'ring', h: 'Left Ring' },
      { k: '3', f: 'middle', h: 'Left Middle' }, { k: '4', f: 'index', h: 'Left Index' },
      { k: '5', f: 'index', h: 'Left Index' }, { k: '6', f: 'index', h: 'Right Index' },
      { k: '7', f: 'index', h: 'Right Index' }, { k: '8', f: 'middle', h: 'Right Middle' },
      { k: '9', f: 'ring', h: 'Right Ring' }, { k: '0', f: 'pinky', h: 'Right Pinky' },
      { k: '-', f: 'pinky', h: 'Right Pinky' }, { k: '=', f: 'pinky', h: 'Right Pinky' }
    ],
    [
      { k: 'TAB', label: 'TAB', w: 1.5 },
      { k: 'q', f: 'pinky', h: 'Left Pinky' }, { k: 'w', f: 'ring', h: 'Left Ring' },
      { k: 'e', f: 'middle', h: 'Left Middle' }, { k: 'r', f: 'index', h: 'Left Index' },
      { k: 't', f: 'index', h: 'Left Index' }, { k: 'y', f: 'index', h: 'Right Index' },
      { k: 'u', f: 'index', h: 'Right Index' }, { k: 'i', f: 'middle', h: 'Right Middle' },
      { k: 'o', f: 'ring', h: 'Right Ring' }, { k: 'p', f: 'pinky', h: 'Right Pinky' },
      { k: '[', f: 'pinky', h: 'Right Pinky' }, { k: ']', f: 'pinky', h: 'Right Pinky' },
      { k: '\\', f: 'pinky', h: 'Right Pinky' }, { k: 'BACKSPACE', label: 'BKSP', w: 1.5 }
    ],
    [
      { k: 'CAPS', label: 'CAPS', w: 1.8 },
      { k: 'a', f: 'pinky', h: 'Left Pinky' }, { k: 's', f: 'ring', h: 'Left Ring' },
      { k: 'd', f: 'middle', h: 'Left Middle' }, { k: 'f', f: 'index', h: 'Left Index' },
      { k: 'g', f: 'index', h: 'Left Index' }, { k: 'h', f: 'index', h: 'Right Index' },
      { k: 'j', f: 'index', h: 'Right Index' }, { k: 'k', f: 'middle', h: 'Right Middle' },
      { k: 'l', f: 'ring', h: 'Right Ring' }, { k: ';', f: 'pinky', h: 'Right Pinky' },
      { k: "'", f: 'pinky', h: 'Right Pinky' }, { k: 'ENTER', label: 'ENTER', w: 1.8 }
    ],
    [
      { k: 'SHIFT-L', label: 'SHIFT', w: 2.2 },
      { k: 'z', f: 'pinky', h: 'Left Pinky' }, { k: 'x', f: 'ring', h: 'Left Ring' },
      { k: 'c', f: 'middle', h: 'Left Middle' }, { k: 'v', f: 'index', h: 'Left Index' },
      { k: 'b', f: 'index', h: 'Left Index' }, { k: 'n', f: 'index', h: 'Right Index' },
      { k: 'm', f: 'index', h: 'Right Index' }, { k: ',', f: 'middle', h: 'Right Middle' },
      { k: '.', f: 'ring', h: 'Right Ring' }, { k: '/', f: 'pinky', h: 'Right Pinky' },
      { k: 'SHIFT-R', label: 'SHIFT', w: 2.2 }
    ],
    [
      { k: 'CTRL-L', label: 'CTRL', w: 1.4 }, { k: 'ALT-L', label: 'ALT', w: 1.3 },
      { k: ' ', label: 'SPACE', f: 'thumb', h: 'Either Thumb', w: 6.2 },
      { k: 'ALT-R', label: 'ALT', w: 1.3 }, { k: 'CTRL-R', label: 'CTRL', w: 1.4 }
    ]
  ];

  function normalizeChar(char) {
    const value = String(char == null ? '' : char).toLowerCase();
    return SHIFTED_KEYS[value] || value;
  }

  function readTheme(containerEl) {
    const root = getComputedStyle(document.documentElement);
    const surface = getComputedStyle(containerEl);
    const read = (name) => surface.getPropertyValue(name).trim() || root.getPropertyValue(name).trim();
    return {
      bg: read('--bg'),
      surface: read('--surface'),
      border: read('--border'),
      dim: read('--dim'),
      text: read('--text'),
      accent: read('--accent'),
      error: read('--error'),
      font: read('--font')
    };
  }

  function mount(containerEl, options = {}) {
    if (!containerEl || typeof window.THREE === 'undefined') return null;

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return null;
    }

    const mode = options.mode === 'guide' ? 'guide' : 'errors';
    const reducedMotion = Boolean(options.reducedMotion);
    const layout = Array.isArray(options.layout) && options.layout.length
      ? options.layout
      : DEFAULT_LAYOUT;
    let theme = readTheme(containerEl);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const keyboard = new THREE.Group();
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const keys = [];
    const keyMeshes = [];
    const keyByChar = new Map();
    const tooltip = document.createElement('div');
    let frameId = null;
    let visible = true;
    let disposed = false;
    let dragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let startYaw = 0;
    let startPitch = 54 * Math.PI / 180;
    let yaw = 0;
    let pitch = startPitch;
    let zoom = 1;
    let activeKey = null;
    let highlightedFinger = null;
    let errors = {};
    let caption = '';
    let lastFrameTime = 0;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(new THREE.Color(theme.bg), 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.tabIndex = 0;
    renderer.domElement.setAttribute('aria-label', '3D keyboard. Use plus to zoom in, minus to zoom out, and zero to reset zoom.');
    containerEl.appendChild(renderer.domElement);

    tooltip.style.position = 'absolute';
    tooltip.style.display = 'none';
    tooltip.style.pointerEvents = 'none';
    tooltip.style.zIndex = '2';
    tooltip.style.padding = '0.35rem 0.55rem';
    tooltip.style.border = '1px solid var(--accent)';
    tooltip.style.borderRadius = '0';
    tooltip.style.background = 'var(--surface)';
    tooltip.style.color = 'var(--text)';
    tooltip.style.fontFamily = 'var(--font)';
    tooltip.style.fontSize = '0.68rem';
    tooltip.style.fontWeight = '700';
    tooltip.style.letterSpacing = '0.04em';
    tooltip.style.whiteSpace = 'nowrap';
    containerEl.appendChild(tooltip);

    const zoomHint = document.createElement('div');
    zoomHint.textContent = 'TAB/CLICK | + IN / - OUT | 0 RESET ZOOM';
    zoomHint.style.position = 'absolute';
    zoomHint.style.right = '0.4rem';
    zoomHint.style.bottom = '0.35rem';
    zoomHint.style.zIndex = '1';
    zoomHint.style.pointerEvents = 'none';
    zoomHint.style.padding = '0.2rem 0.35rem';
    zoomHint.style.background = 'var(--surface)';
    zoomHint.style.color = 'var(--dim)';
    zoomHint.style.fontFamily = 'var(--font)';
    zoomHint.style.fontSize = '0.58rem';
    zoomHint.style.letterSpacing = '0.04em';
    zoomHint.style.opacity = '0.9';
    containerEl.appendChild(zoomHint);

    scene.add(keyboard);
    const ambientLight = new THREE.AmbientLight(new THREE.Color(theme.text), 1.15);
    const keyLight = new THREE.DirectionalLight(new THREE.Color(theme.text), 2.1);
    const rimLight = new THREE.PointLight(new THREE.Color(theme.accent), 1.6);
    keyLight.position.set(-5, 9, 7);
    rimLight.position.set(6, 4, -5);
    scene.add(ambientLight, keyLight, rimLight);

    const gap = 0.12;
    const unit = 1;
    const rowWidths = layout.map((row) =>
      row.reduce((sum, item) => sum + (Number(item.w) || (item.k === ' ' ? 6.2 : 1)) * unit, 0)
      + Math.max(0, row.length - 1) * gap
    );
    const boardWidth = Math.max(...rowWidths);
    const rowDepth = 1;
    const rowGap = 0.12;
    const boardDepth = layout.length * rowDepth + Math.max(0, layout.length - 1) * rowGap;
    const baseGeometry = new THREE.BoxGeometry(boardWidth + 0.42, 0.26, boardDepth + 0.42);
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(theme.surface),
      roughness: 0.72,
      metalness: 0.18
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = -0.16;
    keyboard.add(base);
    const baseEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(baseGeometry),
      new THREE.LineBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.7 })
    );
    baseEdges.position.copy(base.position);
    keyboard.add(baseEdges);

    function addKey(item, x, z) {
      const keyChar = typeof item.k === 'string' ? item.k : '';
      const widthUnits = Number(item.w) || (keyChar === ' ' ? 6.2 : 1);
      const width = widthUnits * unit - gap;
      const capWidth = Math.max(0.25, width - 0.12);
      const capDepth = 0.7;
      const capShape = new THREE.Shape();
      capShape.moveTo(-capWidth / 2, -capDepth / 2);
      capShape.lineTo(capWidth / 2, -capDepth / 2);
      capShape.lineTo(capWidth / 2, capDepth / 2);
      capShape.lineTo(-capWidth / 2, capDepth / 2);
      capShape.closePath();
      const geometry = new THREE.ExtrudeGeometry(capShape, {
        depth: 0.16,
        steps: 1,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.035,
        bevelThickness: 0.035
      });
      geometry.center();
      geometry.rotateX(-Math.PI / 2);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(theme.dim),
        emissive: new THREE.Color(theme.dim),
        emissiveIntensity: 0.08,
        roughness: 0.38,
        metalness: 0.18
      });
      const mesh = new THREE.Mesh(geometry, material);
      const switchHousingGeometry = new THREE.BoxGeometry(Math.min(width * 0.72, 0.76), 0.12, 0.6);
      const switchHousingMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color(theme.border),
        roughness: 0.42,
        metalness: 0.48
      });
      const switchHousing = new THREE.Mesh(switchHousingGeometry, switchHousingMaterial);
      switchHousing.position.set(x, 0.03, z);
      keyboard.add(switchHousing);
      const node = new THREE.Group();
      const edgeMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color(theme.accent),
        transparent: true,
        opacity: 0.78
      });
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edgeMaterial);
      const labelCanvas = document.createElement('canvas');
      labelCanvas.width = 256;
      labelCanvas.height = 128;
      const labelTexture = new THREE.CanvasTexture(labelCanvas);
      labelTexture.colorSpace = THREE.SRGBColorSpace;
      const labelMaterial = new THREE.MeshBasicMaterial({
        map: labelTexture,
        transparent: true,
        depthWrite: false
      });
      const labelGeometry = new THREE.PlaneGeometry(Math.min(width * 0.82, 1.25), 0.48);
      const label = new THREE.Mesh(labelGeometry, labelMaterial);
      label.rotation.x = -Math.PI / 2;
      label.position.y = 0.15;
      node.position.set(x, -0.03 + 0.12, z);
      node.add(mesh, edges, label);
      keyboard.add(node);

      const record = {
        char: keyChar,
        labelText: String(item.label || (keyChar === ' ' ? 'SPACE' : keyChar)).toUpperCase(),
        finger: item.f || '',
        fingerLabel: item.h || '',
        node,
        mesh,
        edges,
        edgeMaterial,
        label,
        labelCanvas,
        labelTexture,
        labelMaterial,
        switchHousing,
        switchHousingMaterial,
        height: 0.24,
        targetHeight: 0.24,
        currentColor: new THREE.Color(theme.dim),
        targetColor: new THREE.Color(theme.dim),
        activeColor: null,
        count: 0,
        pressStarted: 0,
        pressCorrect: true,
        pressUntil: 0,
        baseY: -0.03 + 0.12,
        baseX: x
      };
      keys.push(record);
      keyMeshes.push(mesh);
      const normalized = normalizeChar(keyChar);
      if (normalized.length === 1 || normalized === ' ') keyByChar.set(normalized, record);
      paintLabel(record);
    }

    layout.forEach((row, rowIndex) => {
      const width = rowWidths[rowIndex];
      let x = -width / 2;
      const z = (rowIndex - (layout.length - 1) / 2) * (rowDepth + rowGap);
      row.forEach((item) => {
        const keyWidth = (Number(item.w) || (item.k === ' ' ? 6.2 : 1)) * unit;
        addKey(item, x + (keyWidth - gap) / 2, z);
        x += keyWidth + gap;
      });
    });

    const radius = Math.max(boardWidth, boardDepth) * 1.15;
    function updateCamera() {
      const aspectZoom = Math.min(1.3, Math.max(1, camera.aspect / 1.6));
      const viewRadius = radius / (zoom * aspectZoom);
      camera.position.set(
        viewRadius * Math.sin(yaw) * Math.cos(pitch),
        viewRadius * Math.sin(pitch),
        viewRadius * Math.cos(yaw) * Math.cos(pitch)
      );
      camera.lookAt(0, 0, 0);
    }

    function resize() {
      if (disposed) return;
      const width = Math.max(1, containerEl.clientWidth);
      const height = Math.max(1, containerEl.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      updateCamera();
      requestRender();
    }

    function canRender() {
      return !disposed && visible && !document.hidden;
    }

    function requestRender() {
      if (frameId !== null || !canRender()) return;
      frameId = requestAnimationFrame(renderFrame);
    }

    function renderFrame(time) {
      frameId = null;
      if (!canRender()) return;
      const elapsed = lastFrameTime ? Math.min(50, time - lastFrameTime) : 16;
      lastFrameTime = time;
      let animating = false;

      keys.forEach((key) => {
        const blend = reducedMotion ? 1 : Math.min(1, elapsed / 150);
        key.height += (key.targetHeight - key.height) * blend;
        key.currentColor.lerp(key.targetColor, blend);
        if (Math.abs(key.height - key.targetHeight) > 0.005) animating = true;
        const pressProgress = key.pressUntil > time
          ? Math.max(0, Math.min(1, (time - key.pressStarted) / PRESS_DURATION))
          : 1;
        let pressOffset = 0;
        let shakeOffset = 0;
        if (key.pressUntil > time) {
          if (reducedMotion) {
            pressOffset = pressProgress < 0.7 ? PRESS_TRAVEL : 0;
          } else {
            const down = pressProgress < 0.35
              ? pressProgress / 0.35
              : (1 - pressProgress) / 0.65;
            pressOffset = down * PRESS_TRAVEL;
            if (!key.pressCorrect) shakeOffset = Math.sin(pressProgress * Math.PI * 8) * (1 - pressProgress) * 0.08;
          }
          animating = true;
        }

        key.node.position.y = key.baseY + key.height / 2 - pressOffset;
        key.node.position.x = key.baseX + shakeOffset;
        key.mesh.scale.y = key.height / 0.24;
        key.edges.scale.y = key.height / 0.24;
        key.label.position.y = key.height / 2 + 0.015;

        const color = key.currentColor.clone();
        if (key.pressUntil > time) {
          const flashColor = new THREE.Color(key.pressCorrect ? theme.accent : '#ff1f2d');
          color.lerp(flashColor, reducedMotion ? 1 : 1 - pressProgress);
        }
        const errorPress = key.pressUntil > time && !key.pressCorrect;
        if (highlightedFinger && key.finger !== highlightedFinger && !errorPress) color.multiplyScalar(0.28);
        key.mesh.material.color.copy(color);
        const active = activeKey === key;
        key.mesh.material.emissive.copy(active && key.activeColor ? key.activeColor : color);
        key.mesh.material.emissiveIntensity = active
          ? (reducedMotion ? 0.48 : 0.25 + (Math.sin(time * 0.009) + 1) * 0.18)
          : 0.08;
        key.edgeMaterial.color.copy(active && key.activeColor ? key.activeColor : color);
        key.labelMaterial.opacity = key.count > 0 || mode === 'guide' ? 0.95 : 0.42;
        if (active && !reducedMotion) animating = true;
      });

      if (!reducedMotion) {
        keyboard.rotation.y = yaw + Math.sin(time * 0.00035) * 0.018;
        animating = true;
      } else {
        keyboard.rotation.y = yaw;
      }
      renderer.render(scene, camera);
      if (animating || dragging) requestRender();
    }

    function paintLabel(key) {
      const context = key.labelCanvas.getContext('2d');
      context.clearRect(0, 0, key.labelCanvas.width, key.labelCanvas.height);
      context.fillStyle = theme.text;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = `bold 64px ${theme.font || 'monospace'}`;
      context.fillText(key.labelText, key.labelCanvas.width / 2, key.labelCanvas.height / 2, key.labelCanvas.width - 16);
      key.labelTexture.needsUpdate = true;
    }

    function getFingerColor(fingerName) {
      const root = getComputedStyle(document.documentElement);
      const inherited = getComputedStyle(containerEl);
      return inherited.getPropertyValue(`--f-${fingerName}`).trim()
        || root.getPropertyValue(`--f-${fingerName}`).trim()
        || theme.accent;
    }

    function setTooltip(key, event) {
      if (!key) {
        tooltip.style.display = 'none';
        return;
      }
      const rect = containerEl.getBoundingClientRect();
      const name = key.labelText === 'SPACE' ? 'SPACE' : key.labelText;
      const finger = String(key.fingerLabel || key.finger || '').toUpperCase();
      tooltip.textContent = mode === 'errors'
        ? `KEY ${name} | ${key.count} ERROR${key.count === 1 ? '' : 'S'}${finger ? ` | ${finger}` : ''}`
        : `KEY ${name}${finger ? ` | ${finger}` : ''}`;
      tooltip.style.display = 'block';
      const left = Math.max(4, Math.min(event.clientX - rect.left + 12, rect.width - tooltip.offsetWidth - 4));
      const top = Math.max(4, Math.min(event.clientY - rect.top + 12, rect.height - tooltip.offsetHeight - 4));
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    }

    function updatePointer(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(keyMeshes, false)[0];
      setTooltip(hit ? keys.find((key) => key.mesh === hit.object) : null, event);
    }

    function onPointerDown(event) {
      dragging = true;
      renderer.domElement.focus({ preventScroll: true });
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      startYaw = yaw;
      startPitch = pitch;
      renderer.domElement.setPointerCapture(event.pointerId);
      renderer.domElement.style.cursor = 'grabbing';
      requestRender();
    }

    function onPointerMove(event) {
      if (dragging) {
        yaw = Math.max(-25 * Math.PI / 180, Math.min(25 * Math.PI / 180, startYaw + (event.clientX - dragStartX) * 0.004));
        pitch = Math.max(38 * Math.PI / 180, Math.min(70 * Math.PI / 180, startPitch - (event.clientY - dragStartY) * 0.004));
        updateCamera();
        requestRender();
      }
      updatePointer(event);
    }

    function onPointerUp() {
      dragging = false;
      renderer.domElement.style.cursor = 'grab';
      requestRender();
    }

    function onPointerLeave() {
      setTooltip(null);
    }

    function resetView() {
      yaw = 0;
      pitch = startPitch;
      zoom = 1;
      updateCamera();
      requestRender();
    }

    function onZoomKeyDown(event) {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.key === '+' || event.key === '=') {
        zoom = Math.min(1.8, zoom * 1.1);
      } else if (event.key === '-' || event.key === '_') {
        zoom = Math.max(0.7, zoom / 1.1);
      } else if (event.key === '0') {
        zoom = 1;
      } else {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      updateCamera();
      requestRender();
    }

    function onVisibilityChange() {
      if (document.hidden && frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      } else {
        requestRender();
      }
    }

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('dblclick', resetView);
    renderer.domElement.addEventListener('keydown', onZoomKeyDown);
    document.addEventListener('visibilitychange', onVisibilityChange);

    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(resize);
    if (resizeObserver) resizeObserver.observe(containerEl);
    const intersectionObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver((entries) => {
        visible = Boolean(entries[0] && entries[0].isIntersecting);
        if (!visible && frameId !== null) {
          cancelAnimationFrame(frameId);
          frameId = null;
        } else {
          requestRender();
        }
      });
    if (intersectionObserver) intersectionObserver.observe(containerEl);

    function applyErrorData(errorsMap) {
      const counts = {};
      Object.entries(errorsMap || {}).forEach(([char, rawCount]) => {
        const normalized = normalizeChar(char);
        const key = keyByChar.get(normalized);
        const count = Number(rawCount);
        if (key && Number.isFinite(count) && count > 0) counts[normalized] = (counts[normalized] || 0) + count;
      });
      const max = Math.max(0, ...Object.values(counts));
      const dim = new THREE.Color(theme.dim);
      const accent = new THREE.Color(theme.accent);
      const error = new THREE.Color(theme.error);
      keys.forEach((key) => {
        const count = counts[normalizeChar(key.char)] || 0;
        const ratio = max > 0 ? count / max : 0;
        key.count = count;
        key.targetHeight = count > 0 ? 0.14 + ratio * 0.72 : 0.14;
        if (count === 0) {
          key.targetColor.copy(dim);
        } else if (ratio < 0.5) {
          key.targetColor.copy(dim).lerp(accent, ratio * 2);
        } else {
          key.targetColor.copy(accent).lerp(error, (ratio - 0.5) * 2);
        }
        if (reducedMotion) {
          key.height = key.targetHeight;
          key.currentColor.copy(key.targetColor);
        }
      });
      requestRender();
    }

    updateCamera();
    resize();

    return {
      setErrorData(errorsMap, captionText) {
        errors = errorsMap || {};
        caption = String(captionText || '');
        containerEl.dataset.caption = caption;
        if (mode === 'errors') applyErrorData(errors);
      },
      setActiveKey(char, fingerName) {
        activeKey = char == null ? null : keyByChar.get(normalizeChar(char)) || null;
        keys.forEach((key) => {
          key.activeColor = key === activeKey && fingerName
            ? new THREE.Color(getFingerColor(fingerName))
            : null;
        });
        requestRender();
      },
      pressKey(char, isCorrect) {
        const key = keyByChar.get(normalizeChar(char));
        if (!key) return;
        const now = performance.now();
        key.pressStarted = now;
        key.pressUntil = now + PRESS_DURATION;
        key.pressCorrect = Boolean(isCorrect);
        requestRender();
      },
      highlightFinger(fingerName) {
        highlightedFinger = fingerName || null;
        requestRender();
      },
      refreshTheme() {
        theme = readTheme(containerEl);
        renderer.setClearColor(new THREE.Color(theme.bg), 0);
        baseMaterial.color.set(theme.surface);
        baseEdges.material.color.set(theme.accent);
        ambientLight.color.set(theme.text);
        keyLight.color.set(theme.text);
        rimLight.color.set(theme.accent);
        keys.forEach((key) => {
          paintLabel(key);
          key.edgeMaterial.color.set(theme.accent);
          key.switchHousingMaterial.color.set(theme.border);
        });
        if (mode === 'errors') applyErrorData(errors);
        else requestRender();
      },
      resize,
      dispose() {
        if (disposed) return;
        disposed = true;
        if (frameId !== null) cancelAnimationFrame(frameId);
        frameId = null;
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        renderer.domElement.removeEventListener('pointerup', onPointerUp);
        renderer.domElement.removeEventListener('pointercancel', onPointerUp);
        renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
        renderer.domElement.removeEventListener('dblclick', resetView);
        renderer.domElement.removeEventListener('keydown', onZoomKeyDown);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        keys.forEach((key) => {
          key.mesh.geometry.dispose();
          key.mesh.material.dispose();
          key.switchHousing.geometry.dispose();
          key.switchHousing.material.dispose();
          key.edges.geometry.dispose();
          key.edgeMaterial.dispose();
          key.label.geometry.dispose();
          key.labelTexture.dispose();
          key.labelMaterial.dispose();
        });
        baseGeometry.dispose();
        baseMaterial.dispose();
        baseEdges.geometry.dispose();
        baseEdges.material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        tooltip.remove();
        zoomHint.remove();
      }
    };
  }

  window.NeoKeyboard3D = { mount };
})();
