# MediC365 Public Website — Enterprise Frontend

A responsive healthcare SaaS marketing website built with semantic HTML5, Bootstrap 5.3 CSS, SCSS, JavaScript and jQuery. The established MediC365 navy, blue and teal visual identity is retained.

## Run locally

Open the repository folder in Visual Studio Code and use Live Server to open `index.html`.

## Frontend dependencies

- Bootstrap 5.3.3 CSS and its JavaScript bundle
- jQuery 3.7.1
- Bootstrap Icons 1.11.3
- Google Fonts: Manrope and DM Sans
- Sass compiler for the SCSS source

jQuery is loaded before the Bootstrap JavaScript bundle and the shared site script. Keep this order when adding scripts to a page.

## Compile Sass

The active Sass entry point is `assets/medic365.scss`. The active Sass source is `assets/_site.scss`, and the compiled browser stylesheet is `assets/css/medic365.css`.

From the repository root, run:

```powershell
sass --watch assets/medic365.scss:assets/css/medic365.css
```

The `assets/scss/` directory contains an earlier modular SCSS foundation. It is not currently imported by the active Sass entry point; consolidate it only after reconciling its selectors and tokens with the active `assets/_site.scss` source.

## Shared frontend files

- `assets/js/main.js`: shared jQuery-powered interactions, accessible platform tabs, reduced-motion-aware video controls, header state, back-to-top and prototype form feedback.
- `assets/css/enterprise-refinements.css`: additive enterprise styling, visible focus states, refined controls and reduced-motion support.
- `assets/css/platform-page.css`: platform-page-specific styling.
- `assets/images/` and `assets/videos/`: website media assets.

## Production readiness

- The dashboard visual uses illustrative sample figures and must remain clearly labelled as sample content.
- The demo form is frontend-only. It does not transmit or store submissions. Connect it to a secure ASP.NET Core MVC endpoint, add server-side validation, spam protection, consent handling and a privacy notice before collecting personal information.
- Confirm which modules are available in the initial MediC365 release and align marketing copy with shipped functionality.
- Replace sample editorial cards and stock imagery with approved MediC365 content and appropriately licensed assets.
- Publish privacy, terms, support and security pages at real URLs before launch. Do not claim certifications or regulatory compliance until verified.
- Review every page at desktop, tablet and mobile widths. Run HTML validation, local-link checks, Sass compilation and JavaScript checks before release.
- Autoplay video is muted. Keep a visible pause control and respect reduced-motion preferences.
