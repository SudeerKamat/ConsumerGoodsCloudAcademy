# CG Cloud Academy

A complete, hands-on learning project for **Salesforce Consumer Goods Cloud** — beginner to architect — built as a multi-page Progressive Web App with Material Design.

---

## What's inside

11 chapter pages covering CG Cloud end-to-end, plus interactive practice and reference:

```
cg-cloud-academy/
├── index.html               ← Home dashboard
├── introduction.html        ← What is CG Cloud?
├── data-model.html          ← The data model (most important chapter)
├── retail-execution.html    ← Perfect Store + KPI scoring
├── visit-management.html    ← Visit lifecycle, planning, routes
├── order-management.html    ← Orders, returns, Penny-Perfect Pricing
├── assortment.html          ← Must-stock lists, voids, distribution
├── promotions.html          ← Trade Promotion Management (TPM)
├── mobile-offline.html      ← The offline app, briefcase, sync conflicts
├── einstein.html            ← Image Recognition + Visit Recommendations
├── implementation.html      ← Hands-on Salesforce setup (10 phases)
├── architect-guide.html     ← Patterns, anti-patterns, scale, security
├── trailhead.html           ← Curated Trailhead modules + projects
├── quiz.html                ← Interactive quizzes, 11 categories
├── glossary.html            ← Every term, with search
│
├── css/
│   └── styles.css           ← One Material Design 3 stylesheet
├── js/
│   ├── main.js              ← Nav, search, progress tracking, PWA
│   └── quiz.js              ← Quiz engine + question bank
│
├── manifest.json            ← PWA manifest (installable)
├── service-worker.js        ← Offline caching
└── README.md                ← This file
```

---

## How to run it

### Option A — Open directly (simplest)
Just double-click `index.html` and the site works in any modern browser. The only thing that won't work this way is the service worker (PWA install + full offline) — browsers require a real URL for that.

### Option B — Local web server (recommended)
This unlocks the PWA features.

**Python 3:**
```bash
cd cg-cloud-academy
python3 -m http.server 8000
```
Then open http://localhost:8000 in your browser.

**Node.js:**
```bash
cd cg-cloud-academy
npx serve .
```

**VS Code:**
Install the "Live Server" extension, right-click `index.html` → "Open with Live Server".

### Option C — Host it free
Drop the folder into Netlify, Vercel, Cloudflare Pages, or GitHub Pages — works as-is, no build step.

---

## Features

- ✅ **Multi-page** — every chapter is its own HTML file
- ✅ **Material Design 3 light theme** — Salesforce-aligned blue
- ✅ **Responsive** — works on phone, tablet, desktop
- ✅ **PWA** — installable as an app, works offline once loaded
- ✅ **Progress tracking** — "Mark as complete" on each chapter, saved in `localStorage`
- ✅ **Search** — type-ahead jump to any chapter from the top bar
- ✅ **Interactive quizzes** — 11 categories, instant feedback, score persistence
- ✅ **Searchable glossary** — every CG Cloud term in plain English
- ✅ **Code samples** — Apex, SOQL, Flow recipes throughout
- ✅ **No build step** — pure HTML / CSS / vanilla JS, easy to host anywhere

---

## Recommended learning path

1. Read **Introduction** — understand what CG Cloud is and who uses it
2. Read **Data Model** twice — it's the foundation; everything later builds on it
3. Read each functional module (Retail Execution → Visit → Order → Assortment → Promotion)
4. Read **Mobile & Offline** and **Einstein** for advanced features
5. Work through **Implementation** in a real Trailhead Playground
6. Read **Architect Guide** to think like a senior
7. Take quizzes after each chapter — re-take any you don't pass
8. Use **Trailhead** alongside for hands-on badges
9. Reference the **Glossary** any time a term is unclear

---

## Tweaking the site

### Add/edit quiz questions
All questions live in `js/quiz.js` in the `QUIZ_DATA` object. Add a new category or question — the UI handles the rest automatically.

### Add a new chapter
1. Copy any existing chapter HTML file as a starting template
2. Update `<title>`, breadcrumbs, hero, and content
3. Add a link to it in the side `<aside class="drawer">` of every page (search/replace)
4. Add it to the `TRACKED_PAGES` array in `js/main.js` if it should count toward progress
5. Add it to `SHELL_ASSETS` in `service-worker.js` for offline caching
6. Add it to `SEARCH_INDEX` in `js/main.js` for the search bar

### Restyle
Every visual decision lives in `css/styles.css` as a CSS variable at the top — change `--md-primary`, `--md-bg`, fonts, etc. and the whole site updates.

### Add icons (optional)
The PWA manifest references `icons/icon-192.png` and `icons/icon-512.png`. Add those PNGs to make installs look polished. Without them the app still works but uses default icons.

---

## What this project teaches you

By the end you'll be able to:

- Explain what CG Cloud is and isn't, and where it sits vs other Salesforce clouds
- Read the entire CG Cloud data model from memory (FAPP-VAOI mnemonic)
- Distinguish "Definition" templates from real instance records — the single most useful pattern in CG Cloud
- Configure a Retail Store, Visit, Action Plan, Assessment, KPI, and Order end-to-end
- Implement a KPI rollup with Flow (and know when to reach for Apex)
- Detect voids — the single highest-value insight CG Cloud generates
- Plan and execute a Trade Promotion through the full lifecycle
- Scope a mobile briefcase and pick a conflict policy per field
- Treat Image Recognition as a data source, not a UI
- Apply seven architect-level design principles to any new requirement
- Avoid the ten classic anti-patterns

---

## Credits & disclaimers

- Built as a learning project, not affiliated with Salesforce.
- Salesforce, Trailhead, Sales Cloud, Consumer Goods Cloud, and Einstein are trademarks of Salesforce, Inc.
- Object names, field names, and feature behaviour reflect typical CG Cloud implementations and standard Salesforce patterns. Salesforce evolves the platform regularly — always verify specifics in the current Salesforce documentation and your own org.
- Pricing, licensing, and certification details change frequently. Always confirm at the official Salesforce sources before acting on them.

---

Built with care. Edit it, fork it, share it.
