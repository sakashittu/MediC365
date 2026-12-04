# MediC365 frontend migration — pure HTML/CSS/SCSS/JavaScript/jQuery

## Scope

Migrate the public-facing static website to semantic HTML5, CSS3/SCSS, JavaScript and jQuery. Do not introduce React, Angular, Vue, Blazor, TypeScript, Bootstrap, Tailwind, or another frontend framework.

Scope: index.html, platform.html, solutions.html, hospitals.html, clinics.html, specialist-centres.html, laboratories.html, pharmacies.html, patient-management.html, clinical-workflows.html, appointments-care-coordination.html, patient-engagement.html, hospital-operations.html, laboratory-diagnostics.html, pharmacy-inventory.html and billing-finance-analytics.html.

## Existing dependency migration

The current pages use Bootstrap 5.3 layout and component classes, Bootstrap collapse/dropdown JavaScript, and Bootstrap Icons. Removing the CDN references before replacing these features would break navigation, responsive grids, form layouts and iconography.

Migration order:
1. Create and verify shared design tokens and accessibility primitives.
2. Build native layout primitives: container, grid, columns, spacing, responsive visibility and page sections.
3. Rebuild shared header, mobile navigation, dropdown/mega-menu, buttons, cards, forms, footer, breadcrumbs and CTA components.
4. Replace Bootstrap Icons with inline SVG symbols or accessible inline SVG icons.
5. Replace Bootstrap collapse/dropdown interactions with jQuery modules; preserve keyboard support, focus management, Escape handling and ARIA state.
6. Convert homepage and secondary pages to native layout classes and shared components.
7. Remove Bootstrap CSS, Bootstrap JavaScript and Bootstrap Icons from every HTML page.
8. Compile SCSS to CSS, verify all local references, then validate desktop/tablet/mobile layouts and keyboard navigation.

## Design foundation

Retain the current MediC365 identity:
- Navy: #082b45; deep navy: #06243a; blue: #087dba; teal: #16a68a.
- Ink: #172b3b; muted text: #647789; border: #e4edf2; surface: #f4f8fa.
- Heading font: Manrope; body font: DM Sans.

Use consistent spacing, typography scale, container widths, radii, shadows, borders, interaction states and breakpoints through shared SCSS tokens.

## Quality gates

- No Bootstrap, Bootstrap Icons or frontend framework references remain in HTML.
- No broken local links, stylesheets, scripts, images, fonts or video references.
- No duplicate IDs or invalid heading hierarchy.
- Navigation works by mouse, touch and keyboard; aria-expanded and aria-current are accurate.
- Forms have associated labels, native validation, accessible feedback and no false claim of submission success.
- All pages render without horizontal overflow at mobile, tablet and desktop widths.
- Respect prefers-reduced-motion; all interactive controls have visible focus states.
- Compile SCSS and run HTML/CSS/JavaScript validation before considering the migration complete.

## Current status

The initial shared foundation entrypoint is assets/scss/medic365.scss, with its initial CSS output at assets/css/medic365-foundation.css. This is a first foundation layer only. Existing page styles and Bootstrap dependencies have not yet been removed; they must remain until their native replacements are complete.