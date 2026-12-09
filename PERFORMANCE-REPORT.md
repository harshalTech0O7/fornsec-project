# FORnSEC Website Performance Review

## Scope and method

Reviewed local page assets and image usage, then smoke-tested all nine HTML pages and their referenced local stylesheets, scripts, images, and manifest through a local HTTP server. Source-level checks covered image dimensions/loading behavior and aggregate CSS/JavaScript/image bytes. No production-host measurements were available.

## Results

- **Lighthouse:** Not run. Lighthouse CLI and Chrome/Chromium/Edge executables were unavailable, and browser automation could not complete navigation. No Lighthouse scores or Core Web Vitals are reported.
- **Local HTTP smoke test:** All nine pages and all referenced local resources returned successfully; zero unresolved local references.
- **Images:** 75 image elements were checked. Every local image has explicit dimensions matching the image file; zero mismatches. 56 below-the-fold images use lazy loading.
- **Local image payload:** 29 unique referenced image files total 542,444 bytes.
- **Logo optimization:** Reduced the brand logo from 762,570 bytes to 83,634 bytes (89.0% smaller), at 512 × 172. The original remains preserved.
- **Client image optimization:** Reduced client image 28 from 92,092 bytes to 79,978 bytes (13.2% smaller), at 600 × 263. The original remains preserved.
- **Aggregate source sizes:** CSS files total 99,027 bytes; JavaScript files total 13,249 bytes. These are repository totals, not per-page transfer measurements.
- Local client-logo assets are used instead of the previous remote logo requests. Google Fonts remains the external CSS/font dependency; preconnect hints are present and the stylesheet uses `display=swap`.
- Lightweight animation behavior and reduced-motion handling remain in place.

## Remaining performance work and limitations

- Referenced images are PNG/JPEG; WebP/AVIF output was not generated because no suitable encoder was available in the environment. The original source files are preserved.
- Production compression (Brotli/gzip), cache policy, CDN behavior, TLS/TTFB, and real-device rendering were not measured or verified. Configure these at the hosting layer and measure after deployment.
- Aggregate source sizes do not substitute for a browser network trace, Lighthouse run, or field Core Web Vitals.

No Lighthouse score has been estimated or fabricated.
