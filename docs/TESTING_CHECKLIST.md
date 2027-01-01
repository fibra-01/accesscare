# AccessCare manual testing checklist

Automated tests cover the report helper functions and the production build. The following checks still need a human tester in a real browser.

## Core flow
- [ ] Open Discover and confirm the fictional/demo warning is visible.
- [ ] Search for a sample facility by name.
- [ ] Filter by Kigali and Huye; confirm results change.
- [ ] Open a facility profile and confirm its unverified status is clear.
- [ ] Open the report form and submit a non-personal sample description of at least 12 characters.
- [ ] Confirm the report appears in Reports with a suggested category.
- [ ] Refresh the page and confirm the report remains in the same browser.
- [ ] Submit a short description and confirm it is rejected.
- [ ] Submit more than 1,200 characters and confirm the browser prevents it.

## Keyboard and assistive technology
- [ ] Use Tab and Shift+Tab to reach every navigation item, field and button.
- [ ] Confirm the skip link appears when focused and moves focus to main content.
- [ ] Confirm focus indicators remain visible.
- [ ] Open and close both dialogs using the visible controls.
- [ ] Check the page with a screen reader and confirm controls have understandable names.
- [ ] Test browser zoom at 200% and a narrow mobile viewport.
- [ ] Check reduced-motion and high-contrast operating-system preferences.

## Safety and privacy
- [ ] Confirm the app does not ask for patient names, diagnoses, contact details or medical history.
- [ ] Confirm all facility records are clearly labelled as fictional and unverified.
- [ ] Confirm no screen suggests that AccessCare provides medical diagnosis, triage or treatment.
- [ ] Confirm report content is stored only in the current browser and is not presented as a shared submission.

## Before any public pilot
- [ ] Replace sample records only after direct verification with facilities or trusted organisations.
- [ ] Add source, verifier and last-checked date for every public accessibility claim.
- [ ] Implement secure server-side storage, access controls, rate limits and moderation.
- [ ] Publish a privacy notice and data-retention policy reviewed by an appropriate adult/organisation.
- [ ] Co-design and test with people with disabilities and local accessibility groups.
- [ ] Complete Kinyarwanda localisation and review translations with fluent speakers.
- [ ] Obtain permission before publishing any facility or community-submitted information.
