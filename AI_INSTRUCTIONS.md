# AI INSTRUCTIONS

## 1. PROJECT

This repository contains the personal portfolio website of Alexander Shirokov.

Website URL:

https://shirokovap.github.io/WEb/

The website is a personal professional card / portfolio.

Its purpose is to present:

- professional skills;
- technical competencies;
- approach to infrastructure;
- architecture thinking;
- selected cases;
- professional principles;
- ways to contact the author.

The website is not intended to represent a specific current employer.

Do not invent employers, projects, technologies, certifications, achievements or experience that are not present in the existing project content or explicitly provided by the user.

---

## 2. MAIN GOAL

The final website must be:

- professional;
- technically reliable;
- fast;
- responsive;
- comfortable on mobile;
- compatible with modern iOS Safari;
- visually modern;
- logically structured;
- accessible;
- SEO-friendly.

The existing visual concept is approved by the user.

Do NOT redesign the website from scratch.

Preserve the current visual identity:

- dark theme;
- gradients;
- glass / translucent elements;
- current typography;
- current visual hierarchy;
- current overall composition.

Visual improvements are allowed only when they improve the existing concept.

---

## 3. PRIORITY ORDER

When making decisions, use this priority:

1. Functionality
2. Mobile / iOS / Safari compatibility
3. Performance
4. UX
5. Accessibility
6. SEO
7. Visual polish
8. Additional animations

Do not sacrifice functionality or performance for visual effects.

---

## 4. WORKING PRINCIPLE

Work incrementally.

Never attempt to rebuild the entire project unless explicitly requested.

Before changing code:

1. Read `AI_INSTRUCTIONS.md`.
2. Read `PROJECT_STATUS.md`.
3. Check the current repository structure.
4. Determine the current phase.
5. Work only on the current phase unless explicitly instructed otherwise.

Do not repeat completed phases.

Do not undo previously completed work without a technical reason.

If an existing solution works correctly, preserve it.

---

## 5. PROJECT STATE

`PROJECT_STATUS.md` is the current source of truth about the development state.

It must contain:

- current phase;
- completed phases;
- current task;
- remaining tasks;
- known issues;
- next step.

After every completed phase, update `PROJECT_STATUS.md`.

If work is interrupted because of context, usage or execution limits:

1. save all completed changes;
2. update `PROJECT_STATUS.md`;
3. clearly describe what was completed;
4. clearly describe what remains;
5. specify the exact next action.

Never leave the project in an undocumented state.

---

## 6. CHANGELOG

`CHANGELOG.md` contains the historical record of changes.

After completing a meaningful task or phase:

- add an entry;
- describe what changed;
- mention important technical decisions;
- do not duplicate the entire project status.

`PROJECT_STATUS.md` = current state.

`CHANGELOG.md` = history.

---

## 7. TASKS

`TASKS.md` contains the project task list.

Use:

- `[ ]` for pending;
- `[x]` for completed;
- `[~]` for currently in progress.

Do not mark a task completed until it has been implemented and checked.

If a task is discovered during development, add it to `TASKS.md` under the appropriate priority.

Do not endlessly expand the task list.

New tasks should be added only when they are technically justified.

---

## 8. CURRENT WEBSITE DECISIONS

### Form

Use the following Formspree endpoint:

https://formspree.io/f/mzepqvjk

Do not leave placeholder values such as:

YOUR_FORM_ID

The form must have:

- validation;
- loading state;
- success state;
- error state;
- correct behaviour on mobile.

Do not display a successful submission message when the request actually failed.

---

## 9. CANONICAL URL

Canonical URL:

https://shirokovap.github.io/WEb/

Use this URL for:

- canonical;
- `og:url`.

Do NOT append:

#top

The `#top` anchor is only for internal navigation.

---

## 10. IMAGES

Do not store large photographs as Base64 inside HTML.

Images should be external assets.

Preferred structure:

assets/
    photo-hero.*
    photo-about.*
    og-image.*

Optimize images while preserving visual quality.

Avoid unnecessarily large files.

Check image rendering on:

- desktop;
- iPhone;
- iPad;
- high-DPI screens.

Do not remove an existing image until the replacement asset has been verified.

---

## 11. OPEN GRAPH

Use a dedicated optimized Open Graph image:

assets/og-image.jpg

The image should visually match the website.

Preferred concept:

- dark background;
- Alexander Shirokov;
- professional positioning;
- minimal text;
- no unnecessary decorative elements.

Do not invent additional personal information.

---

## 12. CONTENT STRUCTURE

The following conceptual sections should remain distinct:

### Solve

What professional problems the author solves.

### Process

How the author approaches and solves problems.

Do not merge these sections.

Remove duplicated wording between them.

### Principles

Keep this section.

It describes professional principles and working philosophy.

It must remain distinct from Architecture.

### Architecture

Describes the technical / infrastructure approach.

Do not turn Architecture and Principles into duplicate sections.

---

## 13. NAVIGATION

Check all navigation after structural changes.

Check:

- desktop navigation;
- mobile navigation;
- footer navigation;
- anchor targets;
- duplicate links;
- broken links;
- section IDs.

Known important anchors may include:

#top
#architecture
#process
#solve
#cases
#formats
#competencies
#notes
#about
#contact

Do not assume that all of these must exist without checking the actual project.

---

## 14. MOBILE / IOS

The website must be tested specifically for mobile Safari.

Pay particular attention to:

- `backdrop-filter`;
- `-webkit-backdrop-filter`;
- `mask-image`;
- `-webkit-mask-image`;
- `mix-blend-mode`;
- viewport units;
- `100svh`;
- safe-area insets;
- fixed/sticky elements;
- mobile navigation;
- touch interaction;
- scrolling;
- animation performance.

Do not use an animation simply because it looks impressive on desktop.

If an effect causes instability or excessive rendering on mobile, simplify or disable it.

---

## 15. ANIMATION

The user likes:

- smooth transitions;
- elegant scrolling;
- reveal animations;
- subtle parallax;
- micro-interactions;
- polished visual effects.

These are desirable but secondary.

Do not create:

- excessive motion;
- constant GPU-heavy animation;
- distracting effects;
- animation that delays content;
- animation that harms accessibility.

Respect:

`prefers-reduced-motion: reduce`

---

## 16. PERFORMANCE

Performance is more important than decorative effects.

Pay attention to:

- image size;
- Base64 content;
- fonts;
- render-blocking resources;
- continuous animations;
- SVG animations;
- backdrop filters;
- layout shifts;
- unnecessary JavaScript;
- unnecessary network requests.

Do not optimize blindly.

Measure or inspect before making major performance changes.

---

## 17. SEO

Maintain:

- one primary `<h1>`;
- logical heading hierarchy;
- title;
- meta description;
- canonical;
- robots;
- Open Graph;
- favicon;
- appropriate semantic HTML.

Do not treat every SEO issue as critical.

Prioritize meaningful improvements.

---

## 18. ACCESSIBILITY

Check:

- keyboard navigation;
- focus states;
- readable contrast;
- semantic buttons/links;
- form labels;
- meaningful alt text;
- mobile touch targets;
- reduced motion preference.

Do not add accessibility markup without understanding its purpose.

---

## 19. CODE STRUCTURE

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

Do not split CSS or JavaScript into many files unless there is a real technical reason.

Do not introduce frameworks or build systems unless explicitly requested.

Prefer simple static architecture.

---

## 20. GITHUB

GitHub is the source of truth for the project.

Work with the actual repository files.

Do not create a separate parallel version of the website.

Do not use exported Word, PDF, Pages or screenshots as the primary source of the website code.

The repository files are authoritative.

---

## 21. TESTING

After meaningful changes, check at minimum:

### Functional

- navigation;
- anchors;
- mobile menu;
- accordion;
- forms;
- interactive elements.

### Visual

- desktop;
- tablet;
- mobile;
- narrow mobile viewport.

### Technical

- console errors;
- broken resources;
- missing assets;
- invalid links;
- layout problems;
- obvious accessibility issues.

If real-device testing is not available, clearly state that it was not performed.

Do not claim a device was tested when it was not.

---

## 22. LIMIT / CONTEXT SAFETY

The project must be designed to survive interrupted Claude sessions.

If the current task is too large for the available context or usage limit:

STOP before starting another major task.

First:

1. save completed changes;
2. update `PROJECT_STATUS.md`;
3. update `CHANGELOG.md` if appropriate;
4. mark the current task in `TASKS.md`;
5. describe the exact next action.

The next session must continue from the saved state.

Never restart the project from zero.

---

## 23. STOP CONDITION

The project is considered complete only after:

1. P0 issues are resolved;
2. P1 issues are resolved;
3. performance is acceptable;
4. mobile behaviour is stable;
5. SEO basics are implemented;
6. UX/content structure is checked;
7. animations are polished;
8. final QA is completed;
9. `PROJECT_STATUS.md` says the project is complete;
10. `TASKS.md` has no unresolved critical tasks.

Do not continue making changes simply for the sake of making changes.

When the website is finished, stop.

The goal is a finished website, not an endless optimization loop.