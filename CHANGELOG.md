# CHANGELOG

All meaningful project changes are recorded here.

---

## [Unreleased]

### Initial audit

A technical audit of the existing website was completed.

### Identified

#### P0

- Formspree placeholder `YOUR_FORM_ID`.
- Large Base64 images embedded into HTML.

#### P1

- Duplicate `#formats` navigation item.
- Cursor uses `mix-blend-mode: screen`.
- Missing WebKit prefixes for several visual effects.
- Missing `-webkit-mask-image`.
- Multiple `<h1>` elements.
- Missing Open Graph image.
- Missing Open Graph URL.
- Missing canonical URL.
- Incomplete desktop navigation.

#### P2

- Multiple SVG animation elements.
- Continuously animated grain effect.
- Google Fonts loading.
- Excessive font-weight variants.
- Missing viewport fallback.
- Mobile animation performance concerns.

#### P3

- Missing robots metadata.
- Incomplete Open Graph metadata.
- Missing canonical metadata.

---

### Project decisions

- Preserve the current visual concept.
- Do not rebuild the website from scratch.
- Keep Solve and Process as separate sections.
- Keep Principles.
- Keep Architecture.
- Move photographs from Base64 to external assets.
- Use Formspree endpoint:
  `https://formspree.io/f/mzepqvjk`
- Use canonical:
  `https://shirokovap.github.io/WEb/`
- Do not include `#top` in canonical or Open Graph URL.
- Use incremental development phases.
- Use `PROJECT_STATUS.md` as the current project state.
- Use `TASKS.md` as the active task list.
- Use `CHANGELOG.md` as historical record.

---

## Version history

No implementation release has been completed yet.

The current repository is in preparation for PHASE 1.