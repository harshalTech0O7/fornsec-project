# FORnSEC Solutions Pvt. Ltd. — Brand Guidelines & Design System

**Primary Brand References:**
- Original Logo: [Pvt Ltd..png](file:///c:/Users/harsh/Desktop/fornsec-redising/reference/Pvt%20Ltd..png) (2048 × 688 px)
- Existing Homepage Screenshot: [forNsec screenshoot.png](file:///c:/Users/harsh/Desktop/fornsec-redising/reference/forNsec%20screenshoot.png) (1754 × 865 px)
- Implementation Token File: [shared.css](file:///c:/Users/harsh/Desktop/fornsec-redising/assets/css/shared.css)

---

## 1. Brand Identity & Core Positioning

- **Company Name:** FORnSEC Solutions Pvt. Ltd. (`FORnSEC Solutions`)
- **Tagline / Positioning:** *Defending the Digital Frontline* — India's premier cyber forensic, cybersecurity, and GRC compliance firm (*Investigate · Protect · Educate*).
- **Brand Personality:** Authoritative, forensically precise, trustworthy, futuristic, enterprise- and law-enforcement-ready.

---

## 2. Logo Preservation & Usage Rules

1. **Preserve Original Logo:** Always use the original `FORnSEC SOLUTIONS Pvt Ltd.` wordmark with the central 3D circuit-board `N`-shield emblem. Never redraw, recolor, or replace the shield with generic icons.
2. **Light-Grey Header Placement:** On the light-grey frosted navbar (`#DDE4EA`), use the dark-charcoal wordmark (`#4C5456` / `#4E5658`) + blue/cyan shield variant matching [Pvt Ltd..png](file:///c:/Users/harsh/Desktop/fornsec-redising/reference/Pvt%20Ltd..png).
3. **Dark Navy Footer Placement:** On dark navy (`#040D1F`), use the light-wordmark + glowing blue/cyan shield variant (`fornsec-logo-dark.png`).
4. **Clear Space & Sizing:** Maintain minimum clear space equal to the height of the `N` inside the shield on all sides. Desktop navbar logo height: `54px`; mobile: `42px–46px`.

---

## 3. Refined Color Palette & CSS Variables

> **Strict Guardrail:** Purple (`#A855F7`), pink, and unrelated neon-green (`#00FF88`) accents from the legacy site are excluded. All UI surfaces, highlights, and category accents use the Dark Navy, Electric Blue, Cyan, and Teal spectrum below, with WhatsApp green reserved strictly for WhatsApp actions.

| Role | Token (`shared.css`) | Hex / Value | Verification Source |
| :--- | :--- | :--- | :--- |
| **Dark Navy (Primary Canvas / Hero)** | `--bg-abyss` | `#040D1F` | Existing `--navy` & screenshot (`#001020`) |
| **Secondary Navy (Alt Sections)** | `--bg-navy` | `#03193C` | Refined from user spec + screenshot (`#001838`–`#001840`) |
| **Mid / Elevated Navy (Cards)** | `--bg-navy-mid`, `--bg-elevated` | `#071428`, `#0A1F44` | Existing `--navy2`, `--blue-dark` |
| **Electric Blue (Primary Gradient Start)** | `--brand-blue`, `--brand-blue-vivid` | `#087BFF`, `#0066FF` | User spec + existing `--accent2` |
| **Deep Shield Blue** | `--brand-blue-deep` | `#0068A0` | Sampled from `Pvt Ltd..png` shield facets |
| **Cyan (Primary Accent / Highlights)** | `--brand-cyan`, `--brand-cyan-bright` | `#00C5E8`, `#00D4FF` | User spec + existing `--accent` + logo highlights |
| **Teal (Shield Circuit Mid-Tone)** | `--brand-teal`, `--brand-teal-deep` | `#69C4C3`, `#0088B8` | User spec + sampled from `Pvt Ltd..png` circuit traces |
| **Light Grey (Navigation Background)** | `--light-grey`, `--nav-bg` | `#DDE4EA`, `rgba(221, 228, 234, 0.92)` | User spec + frosted light header in `forNsec screenshoot.png` |
| **White (Headings & Contrast Text)** | `--white` | `#FFFFFF` | Verified from screenshot hero H1 |
| **Body & Muted Blue-Grey** | `--text-body`, `--text-muted` | `#C8D8F0`, `#7892AD` | Existing `--text` + refined muted blue-grey |
| **Logo Charcoal & Nav Ink** | `--logo-charcoal`, `--nav-ink` | `#4C5456`, `#111827` | Sampled `#4E5658` from `Pvt Ltd..png` + navbar links |
| **WhatsApp Green (Functional Only)** | `--wa-green`, `--wa-green-hover` | `#20CC6B`, `#1AB35D` | User spec + screenshot (`#28D068`) |

---

## 4. Typography

- **Display / Headings (`--font-display`):** `Orbitron` (`600`, `700`, `800`, `900`) — matches the futuristic geometry of the `FORnSEC` wordmark.
- **UI & Subheadings (`--font-heading`):** `Rajdhani` (`400`, `500`, `600`, `700`) — crisp uppercase navigation links, buttons, and labels.
- **Body Copy (`--font-body`):** `Inter` paired with `Rajdhani` for clean, high-readability paragraphs on dark navy.
- **Fluid Scale:**
  - `h1`: `clamp(2.125rem, 4.8vw, 3.875rem)` (`34px–62px`)
  - `h2`: `clamp(1.625rem, 3.6vw, 2.625rem)` (`26px–42px`)
  - `h3`: `clamp(1.125rem, 2vw, 1.5rem)` (`18px–24px`)
  - Body: `16px` (`1rem`), line-height `1.65–1.7`

---

## 5. Design System Components (Implemented in `shared.css`)

1. **Navigation (`.site-nav`):** Fixed `82px` light-grey frosted header (`#DDE4EA` at 92% opacity with `backdrop-filter: blur(18px)`), dark ink links (`#111827`) with animated blue-to-cyan underline, gradient `Get Consultation` CTA, and accessible full-screen dark-navy mobile drawer (`.mobile-nav`).
2. **Hero & Section Surfaces (`.bg-hero-gradient`, `.bg-circuit-grid`, `.orb`):** Dark navy (`#040D1F` → `#03193C`) with subtle `56px × 56px` cyan grid lines and ambient blue/cyan radial glow orbs.
3. **Cards & Badges (`.card`, `.card-accent-top`, `.badge`, `.chip`):** Frosted dark-navy glass cards (`rgba(10, 31, 68, 0.62)`) with `1px` cyan borders, top gradient accent bars, and smooth `-6px` hover lift + cyan glow.
4. **Buttons (`.btn-primary`, `.btn-outline`, `.btn-wa`, `.wa-float`):** Minimum `48px` height, electric-blue-to-cyan gradient primary CTAs, cyan-bordered outline buttons, and dedicated `#20CC6B` WhatsApp buttons.
5. **Forms (`.form-input`, `.form-select`, `.form-textarea`, `.is-invalid`, `.form-error`):** Dark navy inputs with cyan focus rings (`rgba(0, 197, 232, 0.16)`) and accessible validation states.
6. **Accessibility & Motion:** High-contrast `:focus-visible` cyan outlines, `.skip-link` for keyboard navigation, `.reveal` scroll-animation classes, and `@media (prefers-reduced-motion: reduce)` support.
7. **Responsive Breakpoints:** `1100px` (tablet 2-col grids), `768px` (mobile 1-col stack, `72px` header, mobile menu toggle).
