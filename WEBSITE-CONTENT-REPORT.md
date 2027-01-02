# FORnSEC Solutions Pvt. Ltd. — Website Content & Audit Report

**Source Inspected:**
- Live Website: `https://www.fornsec.in/` (Single-file React 18 + Tailwind CSS + Babel JSX application, ~538.9 KB HTML with embedded JSON-LD `LocalBusiness` schema)
- Reference Logo: [Pvt Ltd..png](file:///c:/Users/harsh/Desktop/fornsec-redising/reference/Pvt%20Ltd..png) (2048 × 688 px)
- Reference Homepage Screenshot: [forNsec screenshoot.png](file:///c:/Users/harsh/Desktop/fornsec-redising/reference/forNsec%20screenshoot.png) (1754 × 865 px)

> **Scope Note:** All facts, counts, services, products, books, URLs, and contact details below are strictly verified from `https://www.fornsec.in/` and the two reference images. No clients, certifications, products, statistics, or testimonials have been invented.

---

## 1. Original Company Logo Analysis

- **Primary Reference:** [Pvt Ltd..png](file:///c:/Users/harsh/Desktop/fornsec-redising/reference/Pvt%20Ltd..png)
- **Live Site Usage:**
  - Navbar (light frosted header): `https://www.fornsec.in/wp-content/uploads/elementor/thumbs/fornsec-logo-light.png` (`height: 60px`)
  - Footer (dark navy background): `https://www.fornsec.in/wp-content/uploads/elementor/thumbs/fornsec-logo-dark.png` (`height: 85px`)
  - JSON-LD `logo`: `https://www.fornsec.in/wp-content/uploads/elementor/thumbs/Fornsec-Logo_new-removebg-preview-qakk26px5j9y818otgexb15fj3yctdqoo8rhpwm4os.png`
  - Favicon / App Icon: `https://www.fornsec.in/wp-content/uploads/2022/01/cropped-cropped-Logo-1-1-270x270.png`
- **Visual Anatomy:**
  - **Wordmark:** `FOR` + `[Shield Emblem with "N"]` + `SEC` (forming `FORnSEC`), with `SOLUTIONS Pvt Ltd.` stacked beneath `SEC`.
  - **Typography:** Futuristic, wide geometric sans-serif for `FOR` and `SEC` (notably a 3-bar segmented `E`), paired with a clean serif/semi-serif `SOLUTIONS` and sans-serif `Pvt Ltd.` in dark slate charcoal (`#4E5658`).
  - **Central Shield Emblem:** A 3D-faceted, circuit-board-textured hexagonal/pointed shield in deep ocean blue (`#0068A0`, `#0078A8`) to bright electric cyan (`#0088B8`, `#10A0C8`, `#18B0D8`, `#10C0E0`), enclosing a glowing cyan `N` at the center.

---

## 2. Existing Brand Colors (Verified)

### Verified from Reference Logo ([Pvt Ltd..png](file:///c:/Users/harsh/Desktop/fornsec-redising/reference/Pvt%20Ltd..png))
- **Background (light canvas):** `#F8F8F8`
- **Wordmark & Subtitle Text (Slate Charcoal):** `#4E5658` (variants `#4D5557`–`#4F5759`)
- **Shield Deep Blue:** `#0068A0`, `#0078A8`
- **Shield Mid Blue / Teal:** `#0088B8`, `#0898C0`, `#10A0C8`
- **Shield Bright Cyan Highlights:** `#18B0D8`, `#10C0E0`, `#0CB8D8`

### Verified from Live Site CSS (`:root` variables & inline styles) and Screenshot ([forNsec screenshoot.png](file:///c:/Users/harsh/Desktop/fornsec-redising/reference/forNsec%20screenshoot.png))
- **Backgrounds:**
  - `--navy`: `#040D1F` (screenshot samples `#001020`)
  - `--navy2`: `#071428` (screenshot samples `#001028`–`#001830`)
  - `--blue-dark`: `#0A1F44` (screenshot samples `#001840`–`#003070`)
  - `--card-bg`: `rgba(10, 31, 68, 0.6)`
  - Navbar glass: `rgba(255, 255, 255, 0.88)` (scrolled: `rgba(255, 255, 255, 0.95)`)
- **Primary Brand Accents:**
  - `--accent` (Cyan): `#00D4FF`
  - `--accent2` (Electric Blue): `#0066FF`
  - `--border`: `rgba(0, 212, 255, 0.15)`
- **Typography & Neutrals:**
  - `--white`: `#FFFFFF`
  - `--text`: `#C8D8F0`
  - `--text-dim`: `#6A85A8`
  - Navbar link text: `#111827`
- **Functional / Secondary Accents Currently on Live Site:**
  - `--wa` (WhatsApp CTA): `#25D366` (hover `#20B358`; screenshot samples `#28D068`)
  - `--accent3` (Neon Green, used in badge dot, Cyber Security category, Toolkit, Ethical Hacking course): `#00FF88` *(Flagged for removal/replacement per redesign requirements)*
  - Orange (Compliance Audit, ComplianceBridge, DPDP page, VAPT course, Amazon CTA): `#FF6B35` / `#CC4400`
  - Purple (Bug Bounty course, Cyber Forensics Toolkit): `#A855F7` *(Flagged for removal per redesign requirements)*
  - Red (YouTube section): `#FF0000` / `#FF4444` / `#CC0000`

---

## 3. Navigation Menu

- **Desktop Navbar (`.nav`):** Fixed full-width frosted white header (`height: 82px`, `max-width: 2000px`).
  - **Left:** FORnSEC light logo (`goHome` action).
  - **Center/Right Links (`.nav-links`):**
    1. `Services` → scrolls to `#services`
    2. `Products` → scrolls to `#products`
    3. `About` → scrolls to `#about`
    4. `Academic` → scrolls to `#training`
    5. `Clients` → scrolls to `#clients`
    6. `Get Consultation` (`.nav-cta` blue-cyan gradient button) → scrolls to `#contact`
- **Mobile Drawer (`.mobile-nav`):** Full-screen dark navy overlay (`rgba(4,13,31,0.98)`) with `Home`, `Services`, `Products`, `About`, `Training` (note: labeled `Academic` on desktop, `Training` on mobile), `Clients`, `Get Consultation`.
- **Internal Routing State:** Client-side React state (`home`, `category`, `service`, `dpdp`) with breadcrumbs on sub-pages (`Home › Services › Category › Service`).

---

## 4. Homepage Design & Section Architecture

1. **Hero Section (`.hero`):**
   - Full-viewport dark navy (`#040D1F`) with fixed 60×60px subtle cyan grid overlay (`.grid-bg`) and two blurred radial orbs (`.orb1`, `.orb2`).
   - Left column: Certification pill (`ISO/IEC 27001:2022 Certified`), `Orbitron` H1 (`Defending the Digital Frontline`), descriptive paragraph, and two CTAs (`WhatsApp Consultation` + `Explore Services`).
   - Right column (hidden below `1100px`): Hexagonal CSS `clip-path` shield with two rotating dashed orbit rings and a flat `🛡️` emoji in the center.
2. **Stats Bar (`.stats-bar`):** 4-column bar directly below hero:
   - `8+` Years of Experience
   - `3000+` Govt Cases Solved
   - `5000+` Private Cases
   - `ISO/IEC` 27001 Certified
3. **Services Section (`#services`):** 3-column category grid (`Cyber Forensic`, `Cyber Security`, `Compliance Audit`), each listing 6–7 clickable sub-services and an `Explore ... →` button.
4. **Products Section (`#products`):** 2×2 grid of 4 product cards (`Vulnivo`, `ComplianceBridge`, `Cyber Security Training Toolkit`, `Cyber Forensics Training Toolkit`).
5. **About Section (`#about`):** 2-column layout with embedded lab photo (`Est. 2015` tag + `8+ Years Experience` badge) and 7 cert/capability chips.
6. **Why Choose Us Section (`#why-us`):** 4-column card grid (`8K+ Cases Resolved`, `100% Confidential`, `24/7 Rapid Response`, `ISO 27001 Certified`).
7. **Training & Education Section (`#training`):**
   - 4 highlight pills (`100% Practical Training`, `Globally Valid Certificate`, `All Levels Beginner–Expert`, `Live Recorded Lectures`)
   - 2×2 grid of 4 certification courses
   - YouTube channel showcase (3 video cards + Subscribe CTA)
   - 3-column Books/Publications grid (with Amazon.in links)
   - Course Guidance CTA box
8. **Trusted By Clients Section (`#clients`):** 7-column grid of 28 client logo slots (`clients/1.png`–`clients/28.png`/`.jpg`).
9. **Contact Section (`#contact`):** 2-column layout (company contact cards + WhatsApp panel on left; interactive WhatsApp-redirect contact form on right).
10. **Footer & Floating WhatsApp Button:** 5-column footer (brand/social + 4 link columns) and fixed bottom-right WhatsApp FAB (`.wa-float`).

---

## 5. Existing Company Information

- **Legal / Brand Name:** FORnSEC Solutions Pvt. Ltd. (`FORnSEC Solutions`, alternate `FORnSEC`)
- **Founded:** `2015` (JSON-LD `foundingDate: "2015"`; About corner tag `Est. 2015`; copy states `8+ years of experience`)
- **Team Size (JSON-LD):** `10–50` employees
- **Core Positioning:** *"India's premier cyber forensic and cyber security firm. We investigate, protect, and educate. Trusted by Law Enforcement Agencies, government bodies, and corporates across India."* / *"Central India Most Trusted Cyber Forensic Pioneer"*
- **Certifications, Recognition & Claims Listed on Site:**
  - `ISO/IEC 27001:2022` Certified
  - `Top 10 Most Cyber Forensic Solutions Providers 2019 – Silicon India Magazine` (`Silicon India Top 10`)
  - `CHFI Advisory Board`
  - Service-page chips also reference `EC-Council`, `CHFI`, `CEH`, `OSCP`, `CISA`, `CISSP`
  - Capability badges in About: `Well Equipped Lab`, `Expert Code Testimony`, `Expertise And Experience Team`, `Court Acceptable Report`
- **Reported Track Record (from existing site):**
  - `3000+` Govt Cases Solved
  - `5000+` Private Cases (`8K+` combined Cases Resolved)
  - Service-specific stats: `500+` Fraud Cases, `300+` IR Cases, `500+` Cases Supported (Legal), `200+` PenTests Done, `500+` Audits Done, `50+` Clients Secured (DFRA)

---

## 6. Services (19 Specialized Services Across 3 Domains)

| Domain | Services Included |
| :--- | :--- |
| **1. Cyber Forensic** (6) | 1. Cyber Forensic Investigation<br>2. Corporate Fraud Investigation<br>3. Ransomware Investigation<br>4. Legal Litigation Support<br>5. Digital Forensics Readiness Assessment (DFRA)<br>6. IR Forensic Retainer Service |
| **2. Cyber Security** (6) | 1. VAPT Services<br>2. Cyber Security Audit (RBI/SEBI aligned)<br>3. Cloud Security Assessment (AWS/Azure/GCP)<br>4. Performance Testing<br>5. Ransomware Readiness Assessment (RRA)<br>6. BCP & DR Compliance |
| **3. Compliance Audit** (7) | 1. DPDP Act 2023 Compliance *(has dedicated custom landing page)*<br>2. ISO 27001 / 9001 Compliance<br>3. GDPR Compliance<br>4. HIPAA Compliance<br>5. SOC 2 Compliance<br>6. PCI DSS Compliance<br>7. SAR-DL System Audit |

Each service detail page includes: Breadcrumb, Hero with quick stats & cert chips, 6 "What We Cover" cards, 4-step Process timeline, 8 Industry-Grade Tools, 6 "Why Choose Us" items, 4 FAQs, CTA banner, and 5 "Other Services" links.

---

## 7. Products (4 Offerings)

1. **VULNIVO** (`Enterprise Platform`)
   - *Tagline:* Streamline & Automate the Complete VAPT Lifecycle.
   - *Frameworks:* OWASP Top 10, SANS Top 25, OWASP WSTG, OWASP API Top 10, OWASP MASTG, Thick Client Standards.
   - *Roles:* Client, Manager, Analyst, Delivery Lead.
   - *Demo Link:* `https://vulnivo.automateandnchill.com/`
2. **COMPLIANCEBRIDGE** (`GRC Platform`)
   - *Tagline:* Bridging Security & Compliance. Your Audit-Ready, Scalable GRC Hub.
   - *Frameworks:* ISO 27001, ISO 9001, DPDP Act, GDPR, HIPAA, PCI DSS, RBI CSF, SOC 2, SAR-DL, Cloud Assessment, RRA, DFRA.
   - *Roles:* Client, Company, Reviewer, Auditor.
   - *Demo Link:* `compliance-bridge.html`
3. **CYBER SECURITY TRAINING TOOLKIT** (`Training Toolkit`)
   - *Tagline:* Defend Systems · Detect Threats · Respond Effectively.
   - *Focus:* Raspberry Pi Security Labs, Network & USB Attack Simulation Tools, Wireless Security & Monitoring Devices, Malware & Spyware Detection Tools.
   - *Demo Link:* `#` (placeholder)
4. **CYBER FORENSICS TRAINING TOOLKIT** (`Training Toolkit`)
   - *Tagline:* Digital Evidence · Investigation · Analysis.
   - *Focus:* Forensic Imager & Hash Calculator, Write Blocker (USB Protection), Mobile/SIM/Memory Card Readers, Data & Mobile Recovery Software, Evidence Bags & Documentation Tools.
   - *Demo Link:* `#` (placeholder)

---

## 8. Academic and Training Information

- **4 Certification Courses:**
  1. `Certification in Cyber Forensic` (Badge: Forensic)
  2. `Certification in Cyber Security & Ethical Hacking` (Badge: Security)
  3. `Certification in VAPT` (Badge: VAPT)
  4. `Certification in Bug Bounty` (Badge: Bug Bounty)
  - *Course Meta:* Globally Certified, 100% Practical, Real Case Scenarios / Hands-on Labs, Flexible Duration. Enrolment CTA routes to WhatsApp.
- **YouTube Channel (`FORnSEC Solutions`):**
  - Channel URL: `https://www.youtube.com/channel/UC9NmivU81PpHDOhavsehriw`
  - 3 featured topic cards: *Introduction to Cyber Forensics*, *Mobile Forensics with Cellebrite*, *Ethical Hacking for Beginners*.
- **3 Published Books (Amazon.in):**
  1. *Primary Level Cyber Forensic Investigation Manual* (`https://www.amazon.in/dp/B09JWN4FWW`)
  2. *Computer Forensic Investigation Guide* (`https://www.amazon.in/dp/B09KCLHHJ6`)
  3. *Computer & Mobile Hardware Booklet* (`https://www.amazon.in/dp/B09KCLXNBF`)

---

## 9. Client Information

- **Headline:** `Trusted by Government & Enterprise` — *"Honored to serve distinguished law enforcement agencies, government bodies, and corporate clients across India."*
- **Client Logos Array (`TRUSTED_LOGOS`):** 28 image paths (`https://www.fornsec.in/clients/1.png` through `28.png` / `.jpg`).
- **Audit Note:** None of the 28 entries include `alt` text or organization names in the source code, and the `onError` fallback attempts to read `logo.alt` (which is `undefined`). During the redesign, client names/alt-texts should be supplied by FORnSEC or verified from the actual `clients/*.png` image files before rendering text fallbacks.

---

## 10. Contact Details

- **Address:** `Plot No.106, Poonam Vihar Part-1, Indraprastha Society, Swavalambi Nagar, Nagpur - 440022, Maharashtra, India`
- **Phone / WhatsApp:** `+91-9923452012` (Customer Service / Primary), `+91-9021039722` (Sales / WhatsApp CTA `9021039722`)
- **Email:** `info@fornsec.in`
- **Website:** `https://www.fornsec.in/` (`www.fornsec.in`)
- **Languages (JSON-LD):** English, Hindi, Marathi
- **Business Hours (Note inconsistency on existing site):**
  - JSON-LD & WhatsApp Panel: `Mon – Sat: 09:00 AM – 07:00 PM IST`
  - Contact Info Card: `Mon – Sat: 10:00 AM – 7:00 PM IST`
- **Social Links:**
  - YouTube: `https://www.youtube.com/channel/UC9NmivU81PpHDOhavsehriw/`
  - LinkedIn: `https://www.linkedin.com/in/fornsecsolutions/`
  - X (Twitter): `https://twitter.com/FornsecS/`
  - Facebook: `https://www.facebook.com/fornsecsolutions/`
  - Instagram: `https://www.instagram.com/fornsecsolutions/`

---

## 11. Existing Website Content & Images Inventory + Findings

### Images Referenced
1. **Logos:** `fornsec-logo-light.png`, `fornsec-logo-dark.png`, `Fornsec-Logo_new-removebg-preview-*.png`, `cropped-cropped-Logo-1-1-270x270.png`
2. **About Lab Photo:** Embedded base64 JPEG (`324,116` chars) — `"FORnSEC Cyber Forensic Lab - Nagpur"`
3. **4 Course Thumbnails:** `developing-digital-forensics-career-showcase_image-7-a-7388_500x394-*.jpg`, `what-is-an-ethical-hacker_500x394-*.jpg`, `cyber-security-best-practices_500x394-*.jpg`, `bug-bounty-hunter_500x394-*.png`
4. **3 Book Covers:** `Primary-Level-Cyber-forensic-investigation-manual-2.jpg`, `Computer-forensic-investigation-guide-1.jpg`, `computer-and-mobile-hardware-booklet.png`
5. **28 Client Logos:** `clients/1.png` – `clients/28.png` (`.png` / `.jpg` mix)
6. **YouTube Thumbnails:** Uses emoji `🎬` fallback box; `hqdefault.jpg` URL is defined in data but not rendered in `<img>`.

### Key Issues Identified for the Redesign
1. **Brand Color Drift:** Existing code introduces `#A855F7` (purple), `#00FF88` (neon green), and `#FF6B35` (orange), diluting the core FORnSEC blue/cyan identity.
2. **Hero Visual Simplicity:** Current hero shield is a flat CSS hexagon with a system emoji (`🛡️`), lacking the premium 3D-inspired, circuit-board shield aesthetic of the FORnSEC logo.
3. **Emoji Reliance:** Heavy use of system emojis (`🔍`, `🛡️`, `⚡`, `🎯`, `🦠`, `💻`) across service cards, tools, and badges reduces visual consistency across OS/browsers.
4. **Technical & Copy Polish Needed:**
   - Single 539 KB HTML file with uncompiled Babel in-browser (`@babel/standalone`) and development React builds (`react.development.js`) hurts performance and SEO.
   - Minor inconsistencies: `Academic` vs `Training` nav label, `9 AM–7 PM` vs `10 AM–7 PM` hours, `Section 63 (BSA Act)` vs `65B Certificate` in course/book copy, placeholder `#` demo links on Toolkits, and missing `alt` attributes on the 28 client logos.
