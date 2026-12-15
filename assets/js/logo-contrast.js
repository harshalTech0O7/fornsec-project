/* ==========================================================================
   Client logo adaptation for the dark theme
   --------------------------------------------------------------------------
   Logo tiles are transparent. Many source logos have a white background or
   black lettering, which would vanish or clash on the navy page. For each
   logo this module (in the browser, original files untouched):
     1. Removes the plain white background connected to the image edges.
     2. If the logo has no white panel of its own, lightens black/grey
        lettering to the site's text colour and lifts very dark brand colours
        so they stay readable.
   Logos with an intrinsic white panel (seals, boxed marks) keep it.
   ========================================================================== */

const MAX_WIDTH = 480;
const WHITE_MIN = 228; // channel value treated as "background white"
const TEXT_RGB = [226, 236, 247]; // --text-primary

function idx(x, y, w) {
  return (y * w + x) * 4;
}

function processLogo(img) {
  const scale = Math.min(1, MAX_WIDTH / img.naturalWidth);
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  const image = ctx.getImageData(0, 0, w, h);
  const d = image.data;

  const isBgWhite = (i) => d[i + 3] > 200 && d[i] >= WHITE_MIN && d[i + 1] >= WHITE_MIN && d[i + 2] >= WHITE_MIN;

  /* 1. Flood-fill white background from the edges */
  const cleared = new Uint8Array(w * h);
  const stack = [];
  const seed = (x, y) => {
    const p = y * w + x;
    if (!cleared[p] && isBgWhite(p * 4)) {
      cleared[p] = 1;
      stack.push(p);
    }
  };
  for (let x = 0; x < w; x += 1) {
    seed(x, 0);
    seed(x, h - 1);
  }
  for (let y = 0; y < h; y += 1) {
    seed(0, y);
    seed(w - 1, y);
  }
  while (stack.length) {
    const p = stack.pop();
    const x = p % w;
    const y = (p - x) / w;
    if (x > 0) seed(x - 1, y);
    if (x < w - 1) seed(x + 1, y);
    if (y > 0) seed(x, y - 1);
    if (y < h - 1) seed(x, y + 1);
  }

  let removed = 0;
  for (let p = 0; p < w * h; p += 1) {
    if (cleared[p]) {
      d[p * 4 + 3] = 0;
      removed += 1;
    }
  }

  // Soften the light anti-aliased fringe next to the removed background
  if (removed) {
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        const p = y * w + x;
        if (cleared[p]) continue;
        const touches =
          (x > 0 && cleared[p - 1]) || (x < w - 1 && cleared[p + 1]) ||
          (y > 0 && cleared[p - w]) || (y < h - 1 && cleared[p + w]);
        if (!touches) continue;
        const i = p * 4;
        const lo = Math.min(d[i], d[i + 1], d[i + 2]);
        if (lo > 160) d[i + 3] = Math.round(d[i + 3] * Math.max(0, (255 - lo) / 95));
      }
    }
  }

  /* 2. Decide whether the logo carries its own white panel */
  let opaque = 0;
  let white = 0;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 128) continue;
    opaque += 1;
    if (Math.min(d[i], d[i + 1], d[i + 2]) >= WHITE_MIN - 8) white += 1;
  }
  const hasWhitePanel = opaque > 0 && white / opaque > 0.3;

  if (!hasWhitePanel) {
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] === 0) continue;
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      let k = 0;
      let target = TEXT_RGB;
      if (max - min < 50) {
        // black / grey lettering -> light text colour
        k = Math.max(0, Math.min(1, (170 - lum) / 120));
      } else if (lum < 110) {
        // dark brand colour (navy, maroon, deep green) -> lift toward white
        k = ((110 - lum) / 110) * 0.8;
        target = [255, 255, 255];
      }
      if (k > 0) {
        d[i] = Math.round(r + (target[0] - r) * k);
        d[i + 1] = Math.round(g + (target[1] - g) * k);
        d[i + 2] = Math.round(b + (target[2] - b) * k);
      }
    }
  }

  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
}

function adapt(img) {
  if (img.dataset.logoAdapted) return;
  img.dataset.logoAdapted = 'true';
  try {
    img.src = processLogo(img);
  } catch {
    /* canvas blocked: show the original logo */
  }
  img.classList.add('is-ready');
}

export function initLogoContrast(selector = '.sector-logo img') {
  const images = document.querySelectorAll(selector);
  if (!images.length) return;
  document.documentElement.classList.add('logo-adapt');
  images.forEach((img) => {
    if (img.complete && img.naturalWidth) adapt(img);
    else {
      img.addEventListener('load', () => adapt(img), { once: true });
      img.addEventListener('error', () => img.classList.add('is-ready'), { once: true });
    }
  });
}
