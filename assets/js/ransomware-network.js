const labels = [
  { text: 'Endpoints', desktop: [.57, .18], mobile: [.07, .16] },
  { text: 'Sandbox', desktop: [.65, .28], mobile: [.51, .18] },
  { text: 'SMB Shares', desktop: [.83, .21], mobile: [.06, .38] },
  { text: 'IOCs', desktop: [.91, .31], mobile: [.57, .38] },
  { text: 'Active Directory', desktop: [.67, .59], mobile: [.09, .60] },
  { text: 'Chain of Custody', desktop: [.75, .70], mobile: [.48, .61] },
  { text: 'RDP / VPN', desktop: [.86, .54], mobile: [.08, .84] },
  { text: 'Backup Vault', desktop: [.92, .67], mobile: [.51, .84] },
];

const repelRadius = 130;
const connectionDistance = 150;
const cursorDistance = 100;
const calloutHeight = 18;
const calloutPadding = 6;
const litigationLabels = [
  { text: 'Chain of Custody', desktop: [.63, .57], mobile: [.10, .43] },
  { text: 'Hash Verification', desktop: [.80, .72], mobile: [.50, .72] },
];
const forensicLabels = [
  ...labels,
  { text: 'Memory Dump', desktop: [.60, .43], mobile: [.07, .47] },
  { text: 'Packet Capture', desktop: [.72, .83], mobile: [.47, .93] },
];
const darkWebLabels = [
  { text: 'Exposed Credentials', mobile: [.15, .12] },
  { text: 'Stealer Logs', mobile: [.67, .22] },
  { text: 'Data Leaks', mobile: [.29, .33] },
  { text: 'Ransomware Leak Sites', mobile: [.68, .44] },
  { text: 'Threat Forums', mobile: [.18, .57] },
  { text: 'Fake Domains', mobile: [.72, .68] },
  { text: 'Impersonation', mobile: [.31, .80] },
  { text: 'Verified Findings', mobile: [.62, .89] },
];
const dfirLabels = [
  { text: 'Endpoints', mobile: [.16, .12] },
  { text: 'Cloud Activity', mobile: [.66, .22] },
  { text: 'Memory Capture', mobile: [.28, .33] },
  { text: 'Disk Images', mobile: [.68, .44] },
  { text: 'Network Logs', mobile: [.18, .56] },
  { text: 'IOCs', mobile: [.72, .68] },
  { text: 'Incident Timeline', mobile: [.30, .79] },
  { text: 'Chain of Custody', mobile: [.62, .89] },
];
const labelPresets = {
  dfir: dfirLabels,
  'dark-web': darkWebLabels,
  litigation: litigationLabels,
  forensic: forensicLabels,
};
const tickDuration = 1000 / 60;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

function reflectAxis(node, position, impulse, drift, min, max) {
  if (node[position] < min) {
    node[position] = min;
    node[impulse] = Math.abs(node[impulse]) * .48;
    node[drift] = Math.abs(node[drift]);
  } else if (node[position] > max) {
    node[position] = max;
    node[impulse] = -Math.abs(node[impulse]) * .48;
    node[drift] = -Math.abs(node[drift]);
  }
}

function startNetwork(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const contained = canvas.hasAttribute('data-contained');
  const showCallouts = !canvas.hasAttribute('data-hide-callouts');
  const hero = contained ? canvas.parentElement : canvas.closest('.cfi-hero');
  const artwork = contained ? null : hero.querySelector('.cfi-hero-image');
  const stackWidth = canvas.dataset.stackWidth ?? 760;
  const mobileLayout = window.matchMedia(`(max-width: ${stackWidth}px)`);
  const calloutTopInset = Number(canvas.dataset.calloutTop ?? calloutHeight / 2 + 4);
  const evidenceLabels = labelPresets[canvas.dataset.callouts] ?? labels;
  const calloutGap = calloutHeight + Number(canvas.dataset.calloutSpacing ?? 4);
  let width = 0;
  let height = 0;
  let nodes = [];
  let callouts = [];
  let calloutTop = 0;
  let calloutBottom = 0;
  let calloutLeft = 0;
  let frame = 0;
  let previousTime = 0;
  let visible = false;
  let elapsed = 0;
  const mouse = { x: null, y: null, clientX: 0, clientY: 0, inside: false };

  function update() {
    for (const node of nodes) {
      const dx = node.x - mouse.x;
      const dy = node.y - mouse.y;
      const distance = mouse.x === null ? Infinity : Math.hypot(dx, dy);
      const force = Math.max(0, (repelRadius - distance) / repelRadius);
      if (force > 0) {
        const directionX = distance > .01 ? dx / distance : Math.cos(node.angle);
        const directionY = distance > .01 ? dy / distance : Math.sin(node.angle);
        node.vx += directionX * force * 1.5;
        node.vy += directionY * force * 1.5;
      }
      if (node.label) {
        node.vx += (node.homeX - node.x) * .009;
        node.vy += (node.homeY - node.y) * .009;
      }
      node.vx *= .94;
      node.vy *= .94;
      // Cap the combined push so a close pass reads as a glide.
      const speed = Math.hypot(node.vx, node.vy);
      if (speed > 4.2) {
        node.vx *= 4.2 / speed;
        node.vy *= 4.2 / speed;
      }
      node.x += node.driftX + node.vx;
      node.y += node.driftY + node.vy;
      reflectAxis(node, 'x', 'vx', 'driftX', node.left, node.right);
      reflectAxis(node, 'y', 'vy', 'driftY', node.top, node.bottom);
      node.glow += (force - node.glow) * .16;
    }
  }

  function line(x, y, endX, endY, alpha) {
    ctx.strokeStyle = `rgba(0, 210, 255, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    for (let index = 0; index < nodes.length; index++) {
      const node = nodes[index];
      for (let other = index + 1; other < nodes.length; other++) {
        const neighbor = nodes[other];
        const distance = Math.hypot(neighbor.x - node.x, neighbor.y - node.y);
        if (distance >= connectionDistance) continue;
        const alpha = (1 - distance / connectionDistance) * .45;
        line(node.x, node.y, neighbor.x, neighbor.y, alpha * Math.min(node.visibility, neighbor.visibility));
      }
      if (mouse.x !== null && !motion.matches) {
        const distance = Math.hypot(node.x - mouse.x, node.y - mouse.y);
        if (distance < cursorDistance) {
          line(mouse.x, mouse.y, node.x, node.y, (1 - distance / cursorDistance) * .12 * node.visibility);
        }
      }
    }

    for (const node of nodes) {
      ctx.globalAlpha = node.label ? .92 : node.visibility;
      ctx.fillStyle = node.label ? '#00d2ff' : '#385a75';
      ctx.shadowBlur = node.label ? 10 + node.glow * 6 : 0;
      ctx.shadowColor = '#00d2ff';
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.label ? 4.5 : 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }
    if (showCallouts) drawCallouts();
  }

  function drawCallouts() {
    // Reserve a full row for every callout, even when repulsion brings nodes together.
    let nextY = calloutTop;
    for (const node of callouts) {
      node.labelY = Math.max(node.y, nextY);
      nextY = node.labelY + calloutGap;
    }
    let maxY = calloutBottom;
    for (let index = callouts.length - 1; index >= 0; index--) {
      const node = callouts[index];
      node.labelY = Math.min(node.labelY, maxY);
      maxY = node.labelY - calloutGap;
    }

    for (const node of callouts) {
      const labelWidth = node.labelWidth;
      const idealX = node.labelOnRight ? node.x + 11 : node.x - labelWidth - 11;
      const labelX = clamp(idealX, calloutLeft, width - labelWidth - 5);
      const labelY = node.labelY;
      const labelEdgeX = clamp(node.x, labelX, labelX + labelWidth);
      const labelEdgeY = contained ? clamp(node.y, labelY - calloutHeight / 2, labelY + calloutHeight / 2) : labelY;
      ctx.lineWidth = 1;
      line(node.x, node.y, labelEdgeX, labelEdgeY, .42);
      ctx.beginPath();
      ctx.roundRect(labelX, labelY - calloutHeight / 2, labelWidth, calloutHeight, 4);
      ctx.fillStyle = 'rgba(7, 16, 30, .92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(91, 212, 244, .32)';
      ctx.stroke();
      ctx.fillStyle = node.glow > .3 ? '#e1faff' : '#bfdeeb';
      ctx.fillText(node.label, labelX + calloutPadding, labelY);
    }
  }

  function render(time) {
    frame = 0;
    if (!motion.matches) {
      elapsed += previousTime ? Math.min(time - previousTime, tickDuration * 3) : tickDuration;
      previousTime = time;
      while (elapsed >= tickDuration) {
        update();
        elapsed -= tickDuration;
      }
    }
    draw();
    if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(render);
  }

  function schedule() {
    if (frame) cancelAnimationFrame(frame);
    frame = previousTime = elapsed = 0;
    if (visible && width && height && !document.hidden) frame = requestAnimationFrame(render);
  }

  function createNode(x, y, index, bounds, label = '') {
    const angle = index * 2.39996;
    return {
      ...bounds, x, y, homeX: x, homeY: y, angle, label, vx: 0, vy: 0, glow: 0,
      driftX: Math.cos(angle) * .24,
      driftY: Math.sin(angle) * .2,
      visibility: label ? 1 : x < width * .47 && y < height * .76 ? .19 : .62,
    };
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.font = '11px ui-monospace, Consolas, monospace';
    ctx.textBaseline = 'middle';

    const compact = contained || mobileLayout.matches;
    const image = compact && artwork ? artwork.getBoundingClientRect() : bounds;
    const imageTop = Math.max(0, image.top - bounds.top);
    const imageHeight = image.height;
    calloutLeft = compact ? 5 : width * .50;
    calloutBottom = height - calloutHeight / 2 - 4;
    calloutTop = Math.max(calloutHeight / 2 + 4,
      Math.min(imageTop + calloutTopInset, calloutBottom - (evidenceLabels.length - 1) * calloutGap));
    nodes = evidenceLabels.map(({ text, desktop, mobile }, index) => {
      const [x, y] = compact ? mobile : desktop;
      const startX = x * width;
      const startY = imageTop + y * imageHeight;
      // Keep each label close to its evidence cluster as it drifts.
      const node = createNode(startX, startY, index, {
        left: Math.max(compact ? 8 : width * .50, startX - 58),
        right: Math.min(width - 9, startX + 58),
        top: Math.max(8, imageTop + 6, startY - 45),
        bottom: Math.min(height - 8, startY + 45),
      }, text);
      node.labelWidth = Math.ceil(ctx.measureText(text).width) + calloutPadding * 2;
      node.labelOnRight = startX + 11 + node.labelWidth < width - 5 ||
        startX - 11 - node.labelWidth < calloutLeft;
      return node;
    });
    callouts = nodes.slice().sort((first, second) => first.homeY - second.homeY);

    const count = compact ? 21 : 39;
    for (let index = 0; index < count; index++) {
      const x = (.04 + (index * .618 % 1) * .92) * width;
      const y = (.06 + (index * .414 % 1) * .88) * height;
      nodes.push(createNode(x, y, index + evidenceLabels.length, {
        left: 4, right: width - 4, top: 4, bottom: height - 4,
      }));
    }
    locateMouse();
    schedule();
  }

  function clearMouse() {
    mouse.inside = false;
    mouse.x = mouse.y = null;
  }

  function locateMouse() {
    if (!mouse.inside) return;
    const bounds = canvas.getBoundingClientRect();
    const x = mouse.clientX - bounds.left;
    const y = mouse.clientY - bounds.top;
    const insideBounds = x >= 0 && x <= width && y >= 0 && y <= height;
    mouse.x = insideBounds ? x : null;
    mouse.y = insideBounds ? y : null;
  }

  function trackPointer(event) {
    mouse.clientX = event.clientX;
    mouse.clientY = event.clientY;
    mouse.inside = true;
    locateMouse();
  }

  hero.addEventListener('pointermove', trackPointer, { passive: true });
  hero.addEventListener('pointerdown', trackPointer, { passive: true });
  hero.addEventListener('pointerleave', clearMouse);
  hero.addEventListener('pointercancel', clearMouse);
  hero.addEventListener('pointerup', event => {
    if (event.pointerType !== 'mouse') clearMouse();
  });
  window.addEventListener('scroll', locateMouse, { passive: true });
  window.addEventListener('blur', clearMouse);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) clearMouse();
    schedule();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearMouse();
    schedule();
  });
  motion.addEventListener('change', schedule);
}

const canvas = document.querySelector('#node-canvas');
if (canvas) startNetwork(canvas);
