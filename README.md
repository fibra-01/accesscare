# AccessCare

**Making healthcare accessible to everyone.**

AccessCare is a community-powered healthcare accessibility prototype. It helps people explore sample facility information, understand which accessibility details are available, and report barriers that may make healthcare harder to access.

## MVP features
- Responsive facility discovery with search and area filtering.
- Facility detail views with explicit unverified-data warnings.
- Community accessibility reports.
- Assisted report categorization using transparent keyword rules (not a live AI model).
- Local browser persistence for submitted demo reports.
- Accessibility guidance for mobility, communication, language and information verification.

## Data and safety
- Facility listings and initial reports are illustrative demo data, not verified real-world records.
- Do not rely on this prototype to choose urgent or emergency care.
- It does not diagnose, triage, or recommend medical treatment.
- Do not enter private medical details or sensitive personal information.
- Before public launch, replace sample data with records verified directly with facilities or authoritative sources, add moderation and abuse protection, and test with people who use assistive technologies.

## Run locally
Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Stack
React, Vite, Lucide React and CSS. Demo reports are stored in browser localStorage.