# TASKS

Legend:

- `[ ]` pending
- `[~]` in progress
- `[x]` completed
- `[-]` intentionally not required

---

# P0 — CRITICAL

## Functionality

- [ ] Configure Formspree endpoint
- [ ] Test successful form submission
- [ ] Test form error state
- [ ] Test form validation

## Initial loading

- [ ] Remove Base64 photographs from HTML
- [ ] Move photographs to `assets/`
- [ ] Verify all image paths after migration

---

# P1 — HIGH

## Navigation

- [ ] Remove duplicate `#formats`
- [ ] Check desktop navigation
- [ ] Check mobile navigation
- [ ] Check footer navigation
- [ ] Check all navigation anchors
- [ ] Check for broken links

## iOS / Safari

- [ ] Review `backdrop-filter`
- [ ] Add required `-webkit-backdrop-filter`
- [ ] Review `mask-image`
- [ ] Add required `-webkit-mask-image`
- [ ] Review cursor `mix-blend-mode`
- [ ] Review fixed/sticky elements
- [ ] Review viewport units
- [ ] Add safe-area handling where required
- [ ] Check mobile scrolling

## HTML / SEO

- [ ] Ensure one primary `<h1>`
- [ ] Check heading hierarchy
- [ ] Add canonical
- [ ] Add `og:url`
- [ ] Add `og:image`
- [ ] Add robots meta

---

# P2 — MEDIUM

## Performance

- [ ] Review SVG animations
- [ ] Reduce unnecessary continuous animation
- [ ] Review grain effect
- [ ] Add `prefers-reduced-motion`
- [ ] Review Google Fonts
- [ ] Reduce unnecessary font weights
- [ ] Review render-blocking resources
- [ ] Check layout shift
- [ ] Check initial loading performance

## Mobile

- [ ] Review `100svh` fallback
- [ ] Test narrow mobile viewport
- [ ] Test mobile menu
- [ ] Test touch interactions
- [ ] Test accordion
- [ ] Test reveal animations
- [ ] Test parallax

---

# P3 — LOW

## Metadata

- [ ] Create optimized `og-image`
- [ ] Add favicon if missing
- [ ] Add Apple touch icon if appropriate
- [ ] Review meta description

---

# CONTENT / UX

- [ ] Review Solve
- [ ] Review Process
- [ ] Review Principles
- [ ] Review Architecture
- [ ] Review Cases
- [ ] Review Competencies
- [ ] Review Notes
- [ ] Review About
- [ ] Review Contact

## Content rules

- [ ] Remove unnecessary repetition
- [ ] Keep Solve and Process separate
- [ ] Keep Principles separate from Architecture
- [ ] Do not invent professional experience
- [ ] Do not add unsupported technologies or achievements

---

# VISUAL POLISH

Only after technical issues are resolved.

- [ ] Improve reveal transitions
- [ ] Improve hover states
- [ ] Improve scroll transitions
- [ ] Review parallax
- [ ] Review glass effects
- [ ] Review gradients
- [ ] Add subtle micro-interactions where useful
- [ ] Check animation performance

---

# FINAL QA

- [ ] Desktop layout
- [ ] Tablet layout
- [ ] Mobile layout
- [ ] iOS Safari where available
- [ ] Navigation
- [ ] Forms
- [ ] Anchors
- [ ] Console errors
- [ ] Missing resources
- [ ] Images
- [ ] Fonts
- [ ] Accessibility basics
- [ ] SEO basics
- [ ] Performance
- [ ] `prefers-reduced-motion`

---

# DEFINITION OF DONE

The project is finished when:

- [ ] No critical P0 issues remain
- [ ] No important P1 issues remain
- [ ] P2 issues are resolved or consciously accepted
- [ ] Website works on desktop
- [ ] Website works on mobile
- [ ] iOS/Safari issues are resolved where testable
- [ ] Form works
- [ ] Navigation works
- [ ] SEO basics are present
- [ ] Accessibility basics are present
- [ ] Performance is acceptable
- [ ] Visual polish is complete
- [ ] Final QA completed
- [ ] PROJECT_STATUS.md updated to COMPLETE
- [ ] CHANGELOG.md updated