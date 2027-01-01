# AccessCare

**Healthcare access, made clearer.**

AccessCare is a student-built prototype for making healthcare accessibility information easier to discover and improving how communities report access barriers. The current release is a front-end demonstration, not a live healthcare directory or reporting service.

## What works in this prototype

- Search and filter illustrative facility profiles by area, service and access information.
- Open facility details with clear warnings that every listing is unverified.
- Submit an accessibility barrier report with basic input validation.
- Receive a suggested report category using transparent keyword rules (not a live AI model).
- Keep demo reports in the current browser using local storage.
- Read guidance covering mobility, communication, language and information verification.
- Run automated utility tests and a production build through GitHub Actions.

## Important limitations and safety

- Facility names, services, accessibility details and initial reports are illustrative demo content. They are **not confirmed real-world facility records**.
- Reports are stored only in the browser that submitted them. There is no shared server, account system, moderation dashboard, or notification service yet.
- Do not use this prototype to choose urgent or emergency care. Contact an appropriate local health service directly for real care.
- AccessCare does not diagnose, triage, or recommend medical treatment.
- Do not submit names, phone numbers, addresses, diagnoses, medical histories, or other private/sensitive information.
- A missing accessibility detail does not mean a facility is inaccessible.
- Before real-world use, the project needs verified facility data, consent-aware community reporting, moderation and abuse prevention, secure server-side storage, a privacy review, and testing with people who use assistive technologies.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Run automated tests:

```bash
npm test
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Technology

React, Vite, Lucide React, CSS and Node.js built-in test runner.

## Hackathon materials

- [Project brief](docs/PROJECT_BRIEF.md)
- [Pitch and judge Q&A](docs/PITCH_AND_DEMO.md)
- [Manual testing checklist](docs/TESTING_CHECKLIST.md)
- [Deployment instructions](docs/DEPLOYMENT.md)

## Project status

This repository contains a functional front-end MVP. It is not a production healthcare service and must not be represented as one.