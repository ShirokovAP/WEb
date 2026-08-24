# PROJECT STATUS

## Project

Personal portfolio website — Alexander Shirokov

Repository:

GitHub repository connected to Claude.

Production URL:

https://shirokovap.github.io/WEb/

---

## Current state

STATUS: IN PROGRESS

CURRENT PHASE: PHASE 0 — Preparation / State Initialization

---

## Important rule

This file describes the CURRENT state of the project.

Do not restart completed work.

Before starting a new task:

1. Read `AI_INSTRUCTIONS.md`.
2. Read this file.
3. Read `TASKS.md`.
4. Inspect the actual repository state.
5. Continue from the current phase.

---

# PHASES

## PHASE 0 — Preparation

Status: IN PROGRESS

Goals:

- establish project state;
- create project documentation;
- preserve current website;
- prepare incremental development workflow.

---

## PHASE 1 — Critical fixes

Status: PENDING

Planned:

- configure Formspree;
- remove duplicate navigation item;
- correct heading hierarchy;
- check anchors;
- check mobile menu;
- check form behaviour.

---

## PHASE 2 — iOS / Safari compatibility

Status: PENDING

Planned:

- `-webkit-backdrop-filter`;
- `-webkit-mask-image`;
- Safari fallbacks;
- viewport handling;
- safe-area handling;
- cursor effects;
- mobile animation behaviour;
- scrolling;
- mobile navigation.

---

## PHASE 3 — Performance

Status: PENDING

Planned:

- remove Base64 photographs;
- move images to `assets/`;
- optimize images;
- reduce unnecessary font weights;
- review Google Fonts loading;
- reduce continuous GPU-heavy animations;
- review SVG animations;
- review grain effect;
- check layout stability.

---

## PHASE 4 — SEO

Status: PENDING

Planned:

- title;
- description;
- canonical;
- robots;
- Open Graph;
- `og:url`;
- `og:image`;
- favicon;
- semantic heading structure.

---

## PHASE 5 — Project structure

Status: PENDING

Preferred structure:

/
├── index.html
├── assets/
├── css/
│   └── style.css
├── js/
│   └── main.js
├── AI_INSTRUCTIONS.md
├── PROJECT_STATUS.md
├── TASKS.md
└── CHANGELOG.md

Do not perform unnecessary refactoring.

---

## PHASE 6 — UX / Content

Status: PENDING

Check:

- Solve;
- Process;
- Principles;
- Architecture;
- Cases;
- Competencies;
- Notes;
- About;
- Contact.

Goals:

- eliminate unnecessary repetition;
- preserve useful sections;
- improve information hierarchy;
- ensure each section has a clear purpose.

Current decisions:

Solve + Process = KEEP BOTH

Principles = KEEP

Architecture = KEEP

Do not merge sections simply to reduce the number of sections.

---

## PHASE 7 — Visual polish

Status: PENDING

Possible improvements:

- smooth transitions;
- reveal animations;
- subtle parallax;
- hover states;
- micro-interactions;
- elegant scrolling;
- refined gradients;
- refined glass effects.

Performance remains more important than visual effects.

---

## PHASE 8 — FINAL QA

Status: PENDING

Check:

- desktop;
- tablet;
- mobile;
- iOS Safari where available;
- navigation;
- form;
- anchors;
- console;
- assets;
- performance;
- accessibility;
- SEO;
- responsive layout.

The phase is complete only when there are no known critical issues.

---

# CURRENT WORK

Current task:

Prepare the repository for phased implementation.

Next action:

After the documentation files are committed, begin PHASE 1.

---

# KNOWN ISSUES FROM INITIAL AUDIT

The following issues were identified during the initial audit.

### P0

- Formspree contains `YOUR_FORM_ID`.
- Large Base64 images are embedded in HTML.

### P1

- `#formats` appears duplicated in navigation.
- `mix-blend-mode: screen` is used by cursor effect.
- missing WebKit prefixes for several `backdrop-filter` declarations.
- missing `-webkit-mask-image`.
- two `<h1>` elements.
- missing `og:image`.
- missing `og:url`.
- missing canonical.
- missing some navigation entries.

### P2

- multiple SVG animation elements.
- continuously animated grain effect.
- Google Fonts loading.
- unnecessary font weights.
- `100svh` fallback.
- mobile animation load.

### P3

- robots meta missing.
- Open Graph preview incomplete.
- canonical missing.

IMPORTANT:

This list was produced during an audit.

Before fixing an item, verify that it still exists in the current repository.

Do not blindly modify code based only on this list.

---

# CURRENT DECISION

The visual concept is approved.

Do not redesign the website from scratch.

The goal is:

FIX → OPTIMIZE → POLISH → TEST → FINISH

Not:

REDESIGN → REBUILD → REDESIGN AGAIN