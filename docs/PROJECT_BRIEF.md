# AccessCare — project brief

## One-sentence pitch
AccessCare is a community-powered way to make healthcare accessibility information easier to find and easier to improve, especially for people who need clear information before travelling to a facility.

## Problem
People may have difficulty finding reliable information about practical access needs at healthcare facilities: step-free entrances, accessible washrooms, communication support, languages, and clear directions. When this information is missing or out of date, a person may have to make extra calls or travel without knowing whether their needs can be accommodated.

This is a problem hypothesis for the prototype, not a claim that a formal local study has already proven prevalence. The team should validate it through short interviews with people with disabilities, caregivers, health workers and community organisations.

## Proposed solution
AccessCare combines:
1. A searchable directory concept for healthcare facilities and their services.
2. Structured accessibility information that distinguishes confirmed details from missing or unverified details.
3. A community report flow for missing information and access barriers.
4. A review process concept so reports are checked before public information changes.

## What is implemented in this repository
- Responsive React interface.
- Clearly fictional sample facility discovery, search and area filtering.
- Facility detail dialogs with visible unverified-data warnings.
- Community report form with basic validation and suggested categories.
- Browser-local demo report persistence.
- Accessibility guidance, keyboard focus styles, skip link, labelled controls and dialog semantics.
- Automated unit tests for report utilities and a GitHub Actions build/test workflow.

## What is not implemented
- No live facility database or verified directory.
- No user accounts, server-side report storage, moderation queue or notifications.
- No live AI model. Categorisation is a small keyword-based helper.
- No completed Kinyarwanda translation or validated screen-reader audit.
- No emergency, diagnosis, triage or treatment functionality.

## Accessibility approach
The product should support people with different access needs rather than assume one default user:
- Mobility: record step-free access, ramps, paths, lifts and accessible washrooms only when confirmed.
- Deaf and hard-of-hearing visitors: record sign-language, written communication and caption options.
- Blind and low-vision visitors: use semantic structure, keyboard access, screen-reader labels, readable contrast and clear directions.
- Language: provide plain-language descriptions and prioritise validated Kinyarwanda and English content.
- Data trust: show the verification state, source and last-checked date for each accessibility detail.

The current UI includes initial keyboard and semantic improvements, but a full audit with assistive technology users is still required.

## Privacy and safety
Do not collect health records or unnecessary personal data. A real reporting service should minimise data collection, provide a clear privacy notice, restrict access to reports, protect against spam and abuse, and establish a human review process. Never publish a report that identifies a person without explicit informed consent.

## Feasibility and next milestones
1. Conduct brief, consent-based discovery interviews and document findings without collecting sensitive health information.
2. Work with facilities or trusted local organisations to verify a small initial dataset.
3. Add a secure backend and moderator review queue before accepting public reports.
4. Add Kinyarwanda localisation and test with screen readers, keyboard-only navigation and mobile devices.
5. Run a small supervised pilot and measure whether people can find the information they need.

## Suggested demo walkthrough
1. Search for a sample facility and filter by area.
2. Open its profile and explain why unverified information is clearly labelled.
3. Submit a sample barrier report using non-personal information.
4. Show the suggested category and the local demo report list.
5. Explain what must be verified and moderated before any public launch.

## Honest positioning
AccessCare is a functional front-end prototype that demonstrates the user journey. It is not yet a live healthcare directory or public reporting service.