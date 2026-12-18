# TabKey Digital

A dependency-free, responsive static website for TabKey Digital. It uses native browser modules and CSS; no build step or package install is required.

## Run locally

From the repository root, start any static server that serves `index.html` for app routes:

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173/`. For nested routes, use the included deployment rewrite configuration or a local server with SPA fallback.

## Content

The editable service, system, project, FAQ, insight and legal placeholder data lives in `src/content.js`. Page layouts and route-specific presentation live in `src/main.js`; global styles are in `styles.css`. Add article entries to `insights` with a unique `slug`, summary and body paragraphs to publish them in the Insights listing and detail template.

Project results, approved project visuals, testimonials, product capabilities and legal wording are intentionally not fabricated. Replace their clearly identified placeholders only with verified, approved content. The original logo asset was not present in the supplied repository; the header uses a plain text name until the approved asset is provided.

## Enquiry form

The enquiry form validates required fields and prepares a pre-addressed email in the visitor's email application. It does not submit data to a backend. Configure and test an approved form/email service before treating this as a direct website submission workflow.

## Deployment

The `_redirects` file supports Netlify-style static SPA routing. `vercel.json` provides a Vercel rewrite for app routes. Deploy the repository as a static site with `index.html` as its entry point. Google Fonts are requested for Unbounded, Manrope and DM Mono; local fallback fonts are used if the font service is unavailable.
