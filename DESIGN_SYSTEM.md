# CBTS Website — Build & Reproduction Spec

Static, no-build website for **Centre For Business And Technical Studies (CBTS)**, Harare.
Concept site. Hand this file to an AI agent: following it produces the site exactly as shipped.

## 1. Project structure

```
cbts/
├── index.html        Home
├── courses.html      Course catalogue (filters + study-mode tabs)
├── admissions.html   Steps, requirements, fees enquiry, FAQ
├── about.html        Story + three promises
├── contact.html      Details, WhatsApp enquiry form, map
├── css/styles.css    The entire design system (single file)
├── js/main.js        Progressive enhancement (nav, tabs, filters, forms, reveal)
├── partials/         header.html + footer.html (reference copies; pages inline them)
└── images/           Empty; drop real photos here (see §8)
```

Open `index.html` in a browser, or serve with `python3 -m http.server`. No dependencies except Google Fonts (CDN).

## 2. Design tokens (all defined in `:root` of `css/styles.css`)

| Token | Value | Use |
|---|---|---|
| `--forest-950/900/800/700/600` | `#0c1f19 #11291f #17362a #1f4a39 #2b6049` | Brand green: dark sections, buttons, footer |
| `--sage-25/50/100/200` | `#fafbf7 #f3f5ee #e8ece0 #d5dcc9` | Soft backgrounds, borders, chips |
| `--clay-500/600/700` | `#c8643a #b4552d #96431f` | Primary CTA, eyebrows, accents |
| `--gold-400/500/600` | `#d4ad55 #c29a3f #a07c28` | Accreditation labels, focus ring, highlights |
| `--wa-500/600` | `#25a35a #1d8a4c` | WhatsApp actions only |
| `--ink / --ink-2 / --muted` | `#14201a #3a4a41 #5d6c63` | Text |

**Fonts:** headings `Fraunces` (500/600/700, italic 500), body `Public Sans` (400–700), loaded via one Google Fonts `<link>` in every page `<head>`.
**Radii:** 8 / 14 / 22px, pill 999px (cards 22px, hero/feature blocks 28px).
**Container:** 1180px max, fluid gutter `clamp(1.25rem,4vw,2rem)`. Section padding `clamp(3.5rem,7vw,6.5rem)`.
**Breakpoints:** `1020px` (tablet: hamburger nav, single-column splits) and `640px` (mobile: one column, table becomes stacked rows, WhatsApp button collapses to icon).

## 3. Shared page shell (identical on every page)

Order inside `<body>`:
1. `a.skip-link` → `#main`
2. `.utility` bar: address (left, hidden on mobile), two phone numbers (right)
3. `header.site-header` (sticky, blurred white): `.brand` (mark "CB" + two-line name + tagline) · `nav#site-nav` with Home / Courses / Admissions / About / Contact (current page gets `aria-current="page"` = dark pill) · `.header-cta` Enquire button + `.nav-toggle` (mobile only)
4. `<main id="main">` page content
5. `footer.site-footer`: 4 columns (brand+address, Study, College, Modes) + bottom bar
6. `a.wa-float` fixed bottom-right WhatsApp button
7. `<script src="js/main.js" defer>`

`<html>` carries class `no-js`; JS removes it. Reveal animations (`.reveal`) are visible by default without JS.

## 4. Page-by-page section order

### index.html
1. **Hero** — badge "2026 enrolment open — Day · Evening · Weekend · Online"; H1 "Study *while you earn.* Qualify while you work." (italic green `<em>`); lead; buttons Browse courses (primary) / How to enrol (ghost); proof row 2K+ / 100% / 6; right: photo placeholder with two floating cards (Evening classes from 17:30; Recognised awards).
2. **Facts strip** (`.facts`, overlaps hero by -2.5rem): 4 + 2 modes · 3 schools · 6 accreditations · City centre.
3. **Flagship programmes** — `.table` of 5 courses (Programme / Duration / Modes tags / Award tag). "Full catalogue →" link.
4. **Timetables** (`.section--soft`, `.tabs[data-tabs]`) — Day / Evening / Weekend / Online tabs. Each panel: heading, description, `dl.spec` rows, "Ask about X intake" button, photo placeholder.
5. **Recognition** (`.section--dark`) — 6 `.accred__item` cards: Pearson LCCI, ICM UK, IAC Zimbabwe, SAAA, CIS, City and Guilds.
6. **Skills to Serve** — `.feature` split: photo placeholder + "Flagship course" tag, "Cook it. Plate it. Serve it.", 4-item `.checklist`, two buttons.
7. **Community** (`.section--soft`) — Facebook stats copy + `.rating-box` (100%, 2,000+ followers, 6 reviews). **No invented testimonial quotes** (see §8).
8. **FAQ + Next intakes** — `.accordion` of 4 native `<details>`; sidebar card with pills January / April / July / September (January highlighted).
9. **Visit** (`.section--deep`) — `.visit` split: info + hours list + Call/WhatsApp buttons; Google Maps iframe over a styled fallback.

### courses.html
Page hero → filter chips (school: All/Business/Technical/Hospitality; mode: Any/Day/Evening/Weekend/Online) with live count → 3-col grid of 7 `.course` cards (`data-filter-item data-category data-modes`) → empty-state message → timetable tabs (same markup as home) → CTA band. Skills to Serve card has `id="skills-to-serve"`.

### admissions.html
Page hero → 4-step `.steps` (Message us, Choose your mode, Submit documents, Start your intake) → two cards (What you need to join; Fees & payment `#fees`) → FAQ + intake sidebar (`#faq`) → CTA band.

### about.html
Page hero → story (prose + photo placeholder) → "Three promises" cards (Recognised awards, Flexible by design, Employer-minded) → CTA band.

### contact.html
Page hero → two columns: contact list (visit, tel/WhatsApp, hours) and `.form-card` enquiry form (`form[data-whatsapp]`, `#enquire`) → map block (`#visit`).

## 5. Component contract (class → behaviour)

| Component | Markup requirement | JS |
|---|---|---|
| Mobile nav | `.nav-toggle[aria-controls=site-nav]` toggles `.is-open` on `#site-nav` | Esc closes |
| Tabs | `[data-tabs]` > `[role=tablist]` buttons `[role=tab][aria-controls][data-mode]`, panels `.tabs__panel#panel-<mode>` | click + ←/→ keys; URL hash (`courses.html#evening`) opens that tab |
| Filters | `[data-filter-group]` with `button[data-type=category|mode][data-filter]`, items `[data-filter-item][data-category][data-modes="day evening"]`, `#course-count`, `#course-empty` | sets `hidden`, updates count, `aria-pressed` |
| Enquiry form | `form[data-whatsapp]`, fields `name phone course mode intake message` | builds `https://wa.me/263772784656?text=…` and opens it |
| Prefill | contact page reads `?course=` / `?mode=` into `#f-course` / `#f-mode` | |
| Accordion | native `<details>`, no JS | |
| Reveal | `.reveal` fades in via IntersectionObserver | |

## 6. Content (source of truth)

- **Name:** Centre For Business And Technical Studies (CBTS) · tagline "Harare · For workers & school leavers"
- **Address:** 7th Floor LAPF Centre, Jason Moyo Ave & Chinhoyi St, Harare · "2 min from Copacabana rank · CBD"
- **Phone/WhatsApp:** +263 77 278 4656 (wa.me/263772784656) · Alt: 0719 784 656
- **Hours:** Mon–Fri 08:00–17:00 · Sat 08:00–15:00 · Evening classes from 17:30
- **Modes:** Day Mon–Fri 08:00–16:00 · Evening Mon/Wed/Fri 17:30–20:30 · Weekend Sat 08:00–15:00 · Online (2 live sessions weekly + notes + WhatsApp tutor); plus Block release & Distance
- **Courses (name · duration · modes · award):**
  - Accounting & Business · 6–12 mo · Day/Evening/Weekend/Online · LCCI
  - Skills to Serve — Culinary & Hospitality · 3–6 mo · Day/Weekend · CBTS + Industry
  - Human Resource Management · 9–12 mo · Evening/Weekend/Online · ICM UK
  - Information Technology · 6–12 mo · Day/Evening/Online · City and Guilds
  - Purchasing & Supply · 9–12 mo · Evening/Weekend/Online · CIS
  - Accounting Technician (SAAA) and Local Accounting Pathway (IAC) · duration "Ask us"
- **Social proof:** 2,000+ Facebook followers, 100% recommend, 6 public reviews. Facebook link is a search URL — replace with the real page URL.

## 7. Accessibility & quality rules to preserve

Skip link; visible gold `:focus-visible` ring; tabs keyboard-operable with proper ARIA; ≥44px touch targets; `prefers-reduced-motion` disables animation; one `<h1>` per page; every iframe titled; colour contrast ≥ AA (white on forest/clay, ink on sage).

## 8. To confirm with the client before going live

1. **Photos:** every `.photo--ph` block is a placeholder. Replace with `<div class="photo"><img src="images/…" alt="…" loading="lazy"></div>`. Hero: day class photo; Skills to Serve: culinary photo; Evening/Weekend/Online: campus photos.
2. **Testimonials:** intentionally omitted. Add real Facebook reviews, with permission, in the community section.
3. **Intake months, durations, entry requirements, fees** are indicative and must be verified.
4. **Facebook URL** and Google Maps pin.
5. Optional: contact form currently hands off to WhatsApp; wire to Formspree/email if the college wants form submissions.

## 9. Reproduction checklist for an AI agent

1. Create the structure in §1.
2. Write `css/styles.css` using the tokens in §2 and the sections: Tokens, Base, Layout, Components, Page sections, Utilities, Responsive.
3. Write `js/main.js` per the contract in §5 (vanilla JS, IIFE, no libraries).
4. Build the shell (§3) and paste it into all five pages, changing only `<title>`, meta description and which nav link has `aria-current="page"`.
5. Build each page's sections in the order of §4 using content from §6.
6. Verify: all internal links resolve; no horizontal scroll at 390px and 1366px; tabs, filters, accordion, mobile nav and the WhatsApp form work; Lighthouse accessibility ≥ 95.
