const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const monospace = 'ui-monospace, Consolas, monospace';
const repelRange = 140;
const connectionRange = 165;

const evidenceNodes = [
  { label: 'Devices', desktop: [.59, .15], mobile: [.08, .15] },
  { label: 'Emails', desktop: [.76, .23], mobile: [.58, .20] },
  { label: 'Logs', desktop: [.90, .13], mobile: [.22, .36] },
  { label: 'Databases', desktop: [.68, .43], mobile: [.61, .43] },
  { label: 'Cloud Accounts', desktop: [.83, .55], mobile: [.07, .59] },
  { label: 'Chats', desktop: [.61, .70], mobile: [.62, .68] },
  { label: 'USB', desktop: [.92, .76], mobile: [.34, .83] },
  { label: 'Audit Trail', desktop: [.70, .73], mobile: [.64, .89] },
];

function createNode(baseX, baseY, phase, drift, visibility, label) {
  return { baseX, baseY, phase, drift, visibility, label, offsetX: 0, offsetY: 0, vx: 0, vy: 0, hover: 0 };
}

function initializeNetwork(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return;

  const hero = canvas.closest('.cfi-hero');
  const artwork = hero.querySelector('.cfi-hero-image');
  const pointer = { x: 0, y: 0, clientX: 0, clientY: 0, active: false, inside: false };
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

      const driftX = node.baseX + Math.sin(seconds * .31 + node.phase) * node.drift;
      const driftY = node.baseY + Math.cos(seconds * .24 + node.phase) * node.drift;
      const dx = driftX + node.offsetX - pointer.x;
      const dy = driftY + node.offsetY - pointer.y;
      const distance = Math.hypot(dx, dy);
      const proximity = pointer.active ? Math.max(0, 1 - distance / repelRange) : 0;
      const repel = 1550 * proximity ** 1.25;
      const awayX = distance > .01 ? dx / distance : Math.cos(node.phase);
      const awayY = distance > .01 ? dy / distance : Math.sin(node.phase);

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
        drawLine(node.x, node.y, neighbor.x, neighbor.y, opacity * .45 * Math.min(node.visibility, neighbor.visibility));
      }
    }

    if (pointer.active && !motionPreference.matches) {
      const nearest = nodes.map(node => ({ node, distance: Math.hypot(node.x - pointer.x, node.y - pointer.y) }))
        .filter(({ distance }) => distance < repelRange)
        .sort((first, second) => first.distance - second.distance)
        .slice(0, 2);
      for (const { node, distance } of nearest) {
        drawLine(pointer.x, pointer.y, node.x, node.y, (1 - distance / repelRange) * .34);
      }
    }

    context.font = `500 ${narrow ? 10 : 11}px ${monospace}`;
    context.textBaseline = 'middle';
    for (const node of nodes) {
      const glow = (node.label ? 8 : 5) + node.hover * 7;
      const light = context.createRadialGradient(node.x, node.y, 0, node.x, node.y, glow);
      light.addColorStop(0, `rgba(0, 210, 255, ${(.48 + .4 * node.hover) * node.visibility})`);
      light.addColorStop(1, 'rgba(0, 210, 255, 0)');
      context.fillStyle = light;
      context.fillRect(node.x - glow, node.y - glow, glow * 2, glow * 2);
      context.fillStyle = `rgba(141, 235, 255, ${(.73 + .27 * node.hover) * node.visibility})`;
      context.beginPath();
      context.arc(node.x, node.y, node.label ? 2.2 : 1.35, 0, Math.PI * 2);
      context.fill();
      if (!node.label || canvas.hasAttribute('data-hide-labels')) continue;

      const labelWidth = context.measureText(node.label).width;
      const labelX = Math.min(node.x + 8, width - labelWidth - 8);
      context.lineWidth = 3;
      context.strokeStyle = 'rgba(7, 11, 20, .85)';
      context.strokeText(node.label, labelX, node.y);
      context.fillStyle = `rgba(182, 242, 255, ${.77 + .23 * node.hover})`;
      context.fillText(node.label, labelX, node.y);
      context.lineWidth = 1;
    }
  }

  function render(time) {
    frame = 0;
    const step = lastTime ? Math.min((time - lastTime) / 1000, .032) : 1 / 60;
    lastTime = time;
    updateNodes(time, step, !motionPreference.matches);
    draw();
    if (onScreen && !document.hidden && !motionPreference.matches) {
      frame = requestAnimationFrame(render);
    }
  }

  function schedule() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    if (!width || !height || !onScreen || document.hidden) return;
    frame = requestAnimationFrame(render);
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return;
    narrow = window.matchMedia('(max-width: 760px)').matches;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);

    const image = artwork.getBoundingClientRect();
    const nodeTop = narrow ? image.top - bounds.top : 0;
    const nodeHeight = narrow ? image.height : height;
    nodes = evidenceNodes.map(({ label, desktop, mobile }, index) => {
      const [x, y] = narrow ? mobile : desktop;
      return createNode(x * width, nodeTop + y * nodeHeight, index * 1.9, 5, 1, label);
    });

    const count = narrow ? 21 : 40;
    for (let index = 0; index < count; index++) {
      const x = .04 + ((index * .618) % 1) * .92;
      const y = .08 + ((index * .414) % 1) * .84;
      const behindText = narrow ? y < .55 : x < .5;
      nodes.push(createNode(x * width, y * height, index * 1.7, 5 + index % 5, behindText ? .23 : .67));
    }
    schedule();
  }

  function updatePointerPosition() {
    const bounds = canvas.getBoundingClientRect();
    pointer.x = pointer.clientX - bounds.left;
    pointer.y = pointer.clientY - bounds.top;
    pointer.active = pointer.inside && pointer.x >= 0 && pointer.x <= width &&
      pointer.y >= 0 && pointer.y <= height;
  }

  hero.addEventListener('mousemove', (event) => {
    pointer.clientX = event.clientX;
    pointer.clientY = event.clientY;
    pointer.inside = true;
    updatePointerPosition();
  }, { passive: true });
  hero.addEventListener('mouseleave', () => {
    pointer.inside = false;
    pointer.active = false;
  });
  window.addEventListener('scroll', () => {
    if (pointer.inside) updatePointerPosition();
  }, { passive: true });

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

const canvas = document.querySelector('.cfi-network:not(#node-canvas)');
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
