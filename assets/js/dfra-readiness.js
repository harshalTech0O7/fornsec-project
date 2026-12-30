/**
 * Digital Forensics Readiness Assessment (DFRA) Page
 * Interactive forensic-readiness node network + ticker pause/play control.
 */
(function () {
    'use strict';

    const canvas = document.querySelector('.cfi-network');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let width = 0;
        let height = 0;
        let rafId = null;

        const labels = [
            'Chain of Custody', 'Log Retention', 'Memory Forensics', 'Disk Imaging',
            'Network Capture', 'Cloud Audit', 'ISO/IEC 27037', 'NIST SP 800-86'
        ];

        const nodes = [];
        const mouse = { x: -9999, y: -9999, active: false };

        function initNodes() {
            nodes.length = 0;
            const count = width < 640 ? 14 : 24;
            for (let i = 0; i < count; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.35,
                    vy: (Math.random() - 0.5) * 0.35,
                    r: i < labels.length ? 2.8 : 1.7,
                    label: i < labels.length ? labels[i] : ''
                });
            }
        }

        function resize() {
            const rect = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (!nodes.length) initNodes();
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                if (!reducedMotion) {
                    a.x += a.vx;
                    a.y += a.vy;
                    if (a.x < 0 || a.x > width) a.vx *= -1;
                    if (a.y < 0 || a.y > height) a.vy *= -1;
                }

                if (mouse.active) {
                    const dx = mouse.x - a.x;
                    const dy = mouse.y - a.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 140 && dist > 1) {
                        a.x += (dx / dist) * 0.25;
                        a.y += (dy / dist) * 0.25;
                    }
                }

                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const dist = Math.hypot(a.x - b.x, a.y - b.y);
                    if (dist < 145) {
                        const alpha = (1 - dist / 145) * 0.22;
                        ctx.strokeStyle = 'rgba(34, 211, 238, ' + alpha.toFixed(3) + ')';
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }

                ctx.fillStyle = a.label ? 'rgba(34, 211, 238, 0.85)' : 'rgba(56, 189, 248, 0.45)';
                ctx.beginPath();
                ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
                ctx.fill();

                if (a.label && width >= 640 && !canvas.hasAttribute('data-hide-labels')) {
                    ctx.font = '500 11px "Space Grotesk", system-ui, sans-serif';
                    ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
                    ctx.fillText(a.label, a.x + 7, a.y + 3);
                }
            }

            if (!reducedMotion) {
                rafId = window.requestAnimationFrame(draw);
            }
        }

        const hero = canvas.closest('.cfi-hero');
        if (hero) {
            hero.addEventListener('mousemove', (e) => {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
                mouse.active = true;
            });
            hero.addEventListener('mouseleave', () => {
                mouse.active = false;
            });
        }

        window.addEventListener('resize', resize, { passive: true });
        resize();
        draw();

        document.addEventListener('visibilitychange', () => {
            if (document.hidden && rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            } else if (!document.hidden && !reducedMotion && !rafId) {
                rafId = window.requestAnimationFrame(draw);
            }
        });
    }

    const ticker = document.getElementById('cfiTicker');
    const toggleBtn = document.getElementById('cfiTickerToggle');
    if (ticker && toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const paused = ticker.classList.toggle('is-paused');
            toggleBtn.setAttribute('aria-pressed', String(paused));
            toggleBtn.textContent = paused ? 'Play' : 'Pause';
        });
    }
})();
