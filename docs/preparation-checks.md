# Preparation checks — 2 December 2026

## Passed locally

- Six Node.js tests: unsigned access; Microsoft/GitHub identity separation; two-user data separation; stale/current revisions; invalid cents/dates/media types; signed Cosmos partition and conditional-write request construction.
- JavaScript syntax checks for the browser app and local preview.
- JSON parsing for the optional Cosmos ARM template.
- Local HTTP smoke checks: guest API 401, aad preview sign-in route, save/read synthetic budget, correct cents totals, second simulated session separation, stale HTTP write 409 and explicit local-preview labelling.

Preparation runtime: Node.js 24.22.3. Azure configuration targets the documented Static Web Apps Node.js 22 runtime. Re-run the supplied tests on your PC's Node.js 22 installation.

## Pending

- Azure template validation/deployment under your actual subscription and regional policy.
- Static Web Apps production upload, real Microsoft sign-in and Cosmos persistence.
- Browser rendering and phone-layout checks. Automated browser launch was unavailable because the preparation environment's Chromium executable was missing.
- Hosted second-account separation, signed-out route enforcement and ETag behaviour against real Cosmos.
- Optional monitoring, GitHub CI/CD, portfolio evidence and cleanup.

The local memory adapter and mocked Cosmos responses do not prove that Azure credentials, routing, auth or database permissions are configured correctly.
