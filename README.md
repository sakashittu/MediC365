# MediC365 Public Website — Premium Landing Page

A responsive marketing-site prototype for MediC365, built on Bootstrap 5.3 with a custom navy/blue/teal design system.

## Run locally

Open this folder in Visual Studio Code, right-click `index.html`, and select **Open with Live Server**.

## Compile Sass

From this folder run:

```powershell
sass --watch assets/scss/medic365.scss:assets/css/medic365.css
```

The full stylesheet source is in `assets/scss/_site.scss`; the compiled browser stylesheet is `assets/css/medic365.css`.

## Important before production

- The dashboard visual uses illustrative sample figures and is explicitly labelled as such.
- The demo form is frontend-only and does not transmit or store submissions. Connect it to a secure server-side endpoint, add server validation, spam protection and a privacy notice before collecting personal information.
- Confirm which modules are available in the initial MediC365 release and update marketing copy to match shipped functionality.
- Replace sample editorial cards and stock imagery with approved MediC365 content and assets.
- Publish privacy, terms, support and security pages at real URLs before launch. Do not claim certifications or regulatory compliance until verified.
- Autoplay video is muted because browsers generally block autoplay with sound.
