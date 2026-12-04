# MediC365 Enterprise Frontend Audit & Implementation Plan

**Repository:** `sakashittu/MediC365`  
**Working branch:** `enhancement/enterprise-frontend`  
**Scope:** Homepage, all 15 secondary pages, shared frontend assets  
**Approved stack:** HTML5, Bootstrap CSS, SCSS, JavaScript and jQuery

## 1. Baseline inventory

The repository contains 16 standalone HTML pages:

| Page group | Files |
|---|---|
| Homepage | `index.html` |
| Platform and overview | `platform.html`, `solutions.html` |
| Care-setting solutions | `hospitals.html`, `clinics.html`, `specialist-centres.html`, `laboratories.html`, `pharmacies.html` |
| Product capability pages | `patient-management.html`, `clinical-workflows.html`, `appointments-care-coordination.html`, `patient-engagement.html`, `hospital-operations.html`, `laboratory-diagnostics.html`, `pharmacy-inventory.html`, `billing-finance-analytics.html` |

The active shared assets are:

- `assets/medic365.scss`: Sass entry point.
- `assets/_site.scss`: current primary Sass source.
- `assets/css/medic365.css`: compiled shared stylesheet.
- `assets/css/platform-page.css`: platform-specific stylesheet.
- `assets/js/main.js`: shared site interactions.
- `assets/images/`: image assets and image guidance.
- `assets/videos/medic365-platform-overview.mp4`: platform overview video.
- `assets/images/platform-preview-poster.jpg`: video poster image.

The repository also contains an earlier modular SCSS structure under `assets/scss/` (abstracts, base, components, layout, sections and utilities). Its partials are not currently imported by the active `assets/medic365.scss` entry point. Treat this as an integration/consolidation task, not an assumption that those partials currently drive the website.

## 2. Design foundation to preserve

- Navy: `#082b45` / deep navy `#06243a`
- Blue: `#087dba` / brighter blue `#0b91ce`
- Teal: `#16a68a`
- Ink: `#172b3b`
- Muted text: `#647789`
- Border: `#e4edf2`
- Light surface: `#f4f8fa`
- Heading font: Manrope
- Body font: DM Sans
- Visual language: clinical and confident, generous whitespace, restrained gradients, rounded cards, fine borders, soft shadows and product-interface previews.

## 3. Findings and implementation decisions

1. **Sass path mismatch in documentation:** the README previously pointed to `assets/scss/medic365.scss` and `assets/scss/_site.scss`; the actual active entry/source are `assets/medic365.scss` and `assets/_site.scss`. The README has been corrected.
2. **jQuery was not loaded:** the previous shared script used vanilla JavaScript and Bootstrap's global API. jQuery 3.7.1 is now loaded before Bootstrap's JavaScript bundle and the shared script on all 16 pages.
3. **Shared script refactor:** `assets/js/main.js` now uses jQuery for shared DOM events and interactions, while retaining accessible platform tabs, video controls, reduced-motion handling, back-to-top behavior and the explicit frontend-only form disclaimer.
4. **Shared visual refinements:** `assets/css/enterprise-refinements.css` adds an additive styling layer. It retains Bootstrap and the existing brand styles while strengthening keyboard focus visibility, controls, card hover states, mobile spacing and reduced-motion support.
5. **Prototype form boundary:** the demo form remains a local frontend preview. No claim is made that data is transmitted, stored or processed.
6. **External dependencies:** Google Fonts, Bootstrap, Bootstrap Icons and jQuery currently use external CDNs. A later production-hardening pass should assess self-hosting, integrity/version policy, caching and CSP.

## 4. Exact file-by-file implementation register

### Shared page integration

All 16 HTML files receive the shared enterprise refinement stylesheet. All 16 pages load jQuery before Bootstrap's bundle and `assets/js/main.js`.

- `index.html`
- `platform.html`
- `solutions.html`
- `hospitals.html`
- `clinics.html`
- `specialist-centres.html`
- `laboratories.html`
- `pharmacies.html`
- `patient-management.html`
- `clinical-workflows.html`
- `appointments-care-coordination.html`
- `patient-engagement.html`
- `hospital-operations.html`
- `laboratory-diagnostics.html`
- `pharmacy-inventory.html`
- `billing-finance-analytics.html`

### Shared assets

| File | Implementation |
|---|---|
| `assets/js/main.js` | Refactor shared interactions to jQuery; retain accessibility and prototype safeguards. |
| `assets/css/enterprise-refinements.css` | Additive design/accessibility refinement layer. |
| `README.md` | Correct active Sass paths, document stack and production boundaries. |
| `assets/medic365.scss` | Keep as the active Sass entry point pending planned modular consolidation. |
| `assets/_site.scss` | Preserve as the current primary Sass source; audit and split in a later controlled pass. |
| `assets/css/medic365.css` | Recompile from the active Sass source after approved SCSS changes. |
| `assets/css/platform-page.css` | Retain platform-specific styling; review against shared refinements. |
| `assets/images/README.md` | Review approved image naming, dimensions, licensing and optimization guidance. |
| `assets/images/platform-preview-poster.jpg` | Check responsive crop, compression, alt text at page references and visual consistency. |
| `assets/videos/medic365-platform-overview.mp4` | Check size, poster, muted autoplay, pause control and reduced-motion behavior. |

## 5. Remaining implementation phases

### Phase A — page-by-page HTML quality
- Reformat compressed secondary HTML into readable, maintainable markup.
- Normalize metadata, canonical/SEO/social metadata where appropriate.
- Verify one H1 per page, heading order, landmarks, labels, alt text, breadcrumbs and active navigation state.
- Check all internal links and remove duplicate inline year scripts where the shared script already handles the footer.
- Ensure each page has a coherent, unique page title, description and call to action.

### Phase B — SCSS consolidation
- Establish one authoritative token source.
- Compare the existing `assets/scss/` partials with `assets/_site.scss` and remove duplicate/conflicting definitions only after mapping selectors.
- Split the primary Sass source into abstracts, base, layout, components, sections and page-level partials.
- Keep Bootstrap CSS as the grid/utility foundation; avoid rewriting Bootstrap components unnecessarily.
- Compile to `assets/css/medic365.css` and verify no Sass or CSS errors.

### Phase C — page-specific design refinement
- Homepage: hero hierarchy, product preview, modules, care settings, value proposition, resources and demo conversion.
- Platform: capability discovery, module navigation, product preview and related workflows.
- Solutions and care-setting pages: tailor benefits and workflows to each provider type.
- Capability pages: consistent detail-page structure, contextual related links and practical workflow content.

### Phase D — JavaScript/jQuery quality
- Keep event handlers namespaced and avoid duplicate initialization.
- Confirm mobile navigation closes after all navigation selections.
- Test tabs with keyboard and screen readers.
- Verify reduced-motion behavior and video playback controls.
- Keep forms honest about their frontend-only state until a backend endpoint exists.

### Phase E — release validation
- HTML validation and duplicate-ID checks across all 16 pages.
- Check all local links, stylesheets, scripts, images and video references.
- Compile Sass from a clean environment.
- Run JavaScript syntax checks.
- Browser QA at 1440px, 1024px, 768px, 390px and 320px widths.
- Keyboard-only, focus visibility, contrast and reduced-motion review.
- Check console/network errors and page performance.
- Confirm content, image licensing, privacy, terms, support and security claims before production.

## 6. Out of scope

This work does not implement authentication, subscriptions, demo submission processing, tenant onboarding, hospital workflows, an API or ASP.NET Core MVC endpoints. The public website is a frontend prototype and must be integrated into the ASP.NET Core MVC host separately when that application work begins.
