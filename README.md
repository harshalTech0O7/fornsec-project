# FORnSEC Solutions Pvt. Ltd. — Website Redesign

Static multi-page website for **FORnSEC Solutions Pvt. Ltd.** (`https://www.fornsec.in/`).

## Structure

- **HTML Pages:** `index.html` (root homepage), `main.html` (canonicalized to `/`), `service.html`, `product.html`, `about.html`, `academic.html`, `client.html`, `consultation.html`, `404.html`.
- **Stylesheets (`assets/css/`):** `shared.css` for global tokens/layout + dedicated page stylesheets (`main.css`, `service.css`, `product.css`, `about.css`, `academic.css`, `client.css`, `consultation.css`).
- **Scripts (`assets/js/`):** Modular scripts (`main.js`, `navigation.js`, `animations.js`, `scroll-effects.js`, `forms.js`, `validation.js`).
- **Docs:** `WEBSITE-CONTENT-REPORT.md`, `BRAND-GUIDELINES.md`.
- **Reference Assets:** Preserved in `reference/`.

## SEO Canonical Strategy

- `index.html` is the primary canonical homepage (`https://www.fornsec.in/`).
- `main.html` includes `<link rel="canonical" href="https://www.fornsec.in/">` and `<meta name="robots" content="noindex, follow">` to prevent duplicate content indexing while keeping `main.html` accessible.
