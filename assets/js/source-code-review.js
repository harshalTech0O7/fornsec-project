const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const monospace = 'ui-monospace, Consolas, monospace';
const repelRange = 140;
const connectionRange = 160;

const codeNodes = [
  { label: 'SAST', desktop: [0.60, 0.16], mobile: [0.12, 0.18] },
  { label: 'Code Review', desktop: [0.77, 0.23], mobile: [0.60, 0.20] },
  { label: 'Injection', desktop: [0.90, 0.14], mobile: [0.24, 0.42] },
  { label: 'Auth & Access', desktop: [0.68, 0.44], mobile: [0.60, 0.46] },
  { label: 'Secrets', desktop: [0.84, 0.56], mobile: [0.10, 0.68] },
  { label: 'Crypto', desktop: [0.62, 0.72], mobile: [0.62, 0.72] },
  { label: 'Dependencies', desktop: [0.91, 0.76], mobile: [0.34, 0.86] },
  { label: 'OWASP Top 10', desktop: [0.75, 0.80], mobile: [0.66, 0.89] }
];

function createNode(baseX, baseY, phase, drift, visibility, label) {
  return { baseX, baseY, phase, drift, visibility, label, offsetX: 0, offsetY: 0, vx: 0, vy: 0, hover: 0 };
}

function initializeNetwork(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return;

  const hero = canvas.closest('.cfi-hero');
  const artwork = hero.querySelector('.cfi-hero-image');
  const pointer = { x: 0, y: 0, active: false };
  let width = 0;
  let height = 0;
  let nodes = [];
  let frame = 0;
  let lastTime = 0;
  let onScreen = false;
  let narrow = false;

  function updateNodes(time, step, interactive) {
    const seconds = time / 1000;
    const damping = Math.exp(-5.2 * step);
    const hoverBlend = 1 - Math.exp(-11 * step);
    for (const node of nodes) {
      if (!interactive) {
        node.x = node.baseX;
        node.y = node.baseY;
        node.offsetX = node.offsetY = node.vx = node.vy = node.hover = 0;
        continue;
      }

      const driftX = node.baseX + Math.sin(seconds * 0.31 + node.phase) * node.drift;
      const driftY = node.baseY + Math.cos(seconds * 0.24 + node.phase) * node.drift;
      const dx = driftX + node.offsetX - pointer.x;
      const dy = driftY + node.offsetY - pointer.y;
      const distance = Math.hypot(dx, dy);
      const proximity = pointer.active ? Math.max(0, 1 - distance / repelRange) : 0;
      const repel = 1550 * proximity ** 1.25;
      const awayX = distance > 0.01 ? dx / distance : Math.cos(node.phase);
      const awayY = distance > 0.01 ? dy / distance : Math.sin(node.phase);

      node.vx = (node.vx + (awayX * repel - node.offsetX * 15) * step) * damping;
      node.vy = (node.vy + (awayY * repel - node.offsetY * 15) * step) * damping;
      node.offsetX += node.vx * step;
      node.offsetY += node.vy * step;
      node.x = Math.max(5, Math.min(width - 5, driftX + node.offsetX));
      node.y = Math.max(5, Math.min(height - 5, driftY + node.offsetY));
      node.hover += (proximity - node.hover) * hoverBlend;
    }
  }

  function drawLine(x1, y1, x2, y2, opacity) {
    context.strokeStyle = `rgba(0, 210, 255, ${opacity})`;
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;
    for (let index = 0; index < nodes.length; index++) {
      const node = nodes[index];
      for (let other = index + 1; other < nodes.length; other++) {
        const neighbor = nodes[other];
        const distance = Math.hypot(node.x - neighbor.x, node.y - neighbor.y);
        if (distance >= connectionRange) continue;
        const opacity = 1 - distance / connectionRange;
        drawLine(node.x, node.y, neighbor.x, neighbor.y, opacity * 0.45 * Math.min(node.visibility, neighbor.visibility));
      }
    }

    if (pointer.active && !motionPreference.matches) {
      for (const node of nodes) {
        const distance = Math.hypot(node.x - pointer.x, node.y - pointer.y);
        if (distance >= repelRange) continue;
        drawLine(pointer.x, pointer.y, node.x, node.y, (1 - distance / repelRange) * 0.25 * node.visibility);
      }
    }

    context.font = `${narrow ? 12 : 14}px ${monospace}`;
    context.textBaseline = 'middle';
    for (const node of nodes) {
      const glow = node.hover;
      const radius = (node.label ? 3.2 : 2) + glow * 1.4;
      context.fillStyle = node.label ? `rgba(110, 231, 255, ${0.7 + glow * 0.3})` : `rgba(0, 210, 255, ${0.38 * node.visibility + glow * 0.5})`;
      context.beginPath();
      context.arc(node.x, node.y, radius, 0, Math.PI * 2);
      context.fill();

      if (!node.label || canvas.hasAttribute('data-hide-labels')) continue;
      context.fillStyle = `rgba(155, 235, 255, ${0.8 + glow * 0.2})`;
      context.fillText(node.label, node.x + 9, node.y);
    }
  }

  function tick(time) {
    frame = 0;
    const step = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 0.016;
    lastTime = time;
    updateNodes(time, step, true);
    draw();
    schedule();
  }

  function schedule() {
    if (motionPreference.matches || document.hidden || !onScreen) {
      if (frame) cancelAnimationFrame(frame);
      frame = lastTime = 0;
      updateNodes(0, 0, false);
      draw();
      return;
    }
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    narrow = width < 760;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const image = artwork ? artwork.getBoundingClientRect() : null;
    const nodeTop = narrow && image ? image.top - bounds.top : 0;
    const nodeHeight = narrow && image && image.height > 0 ? image.height : height;

    nodes = codeNodes.map(({ label, desktop, mobile }, index) => {
      const [x, y] = narrow ? mobile : desktop;
      return createNode(x * width, nodeTop + y * nodeHeight, index * 1.9, 5, 1, label);
    });

    const count = narrow ? 21 : 40;
    for (let index = 0; index < count; index++) {
      const x = 0.04 + ((index * 0.618) % 1) * 0.92;
      const y = 0.08 + ((index * 0.414) % 1) * 0.84;
      const behindText = narrow ? y < 0.55 : x < 0.5;
      nodes.push(createNode(x * width, y * height, index * 1.7, 5 + (index % 5), behindText ? 0.23 : 0.67));
    }
    schedule();
  }

  hero.addEventListener('mousemove', (event) => {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
  }, { passive: true });
  hero.addEventListener('mouseleave', () => { pointer.active = false; });

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (!onScreen) pointer.active = false;
    schedule();
  }).observe(canvas);
  motionPreference.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pointer.active = false;
    schedule();
  });
}

const canvas = document.querySelector('.cfi-network');
if (canvas) initializeNetwork(canvas);

const pauseButton = document.querySelector('.cfi-ticker-control');
if (pauseButton) {
  const ticker = pauseButton.closest('.cfi-ticker');
  pauseButton.hidden = false;
  pauseButton.addEventListener('click', () => {
    const paused = ticker.classList.toggle('is-paused');
    pauseButton.setAttribute('aria-pressed', String(paused));
    pauseButton.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  });
}
