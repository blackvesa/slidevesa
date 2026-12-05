# Sprint 0 — Firebase Project Initialization

> SlideVesa · Sprint Completion Report · 2026-12-05

| Field | Value |
|---|---|
| Status | COMPLETED — Product Owner approved |
| Phase | Infrastructure |
| Original budget | 2 hours |
| Repository | [blackvesa/slidevesa](https://github.com/blackvesa/slidevesa) |
| Acceptance gate | Sprint 0 accepted; Gate A subsequently accepted with Sprint 1 |

## 1. Objective

Establish the isolated Firebase Hosting environment and verify the local toolchain and GitHub connection for SlideVesa. SlideVesa is a standalone presentation frontend for the PermittaPortal concept, not the PermittaPortal application.

## 2. Completed work

- Firebase account authorization and account selection completed. The previous account was retained.
- Firebase project `SunumVesa` / project ID `sunumvesa` confirmed in CLI output.
- Hosting site `sunumvesacons` created; production URL: <https://sunumvesacons.web.app/>.
- Existing Hosting site `sunumvesa` retained and excluded from the SlideVesa deployment destination.
- Firebase Hosting dashboard confirmed both sites existed and were awaiting their first release at Sprint 0 closure.
- Spark (no-cost) plan confirmed from the Firebase Console screenshot.
- GitHub account, repository remote (HTTPS), local `main` branch and local commit identity verified from terminal output.
- Project isolation accepted by the Product Owner.
- No source-code implementation, first commit or application release was required in Sprint 0. These were completed in Sprint 1.

## 3. Environment baseline

Versions reported by the Product Owner at Sprint 0 (not assertions about the latest available versions):

| Tool | Version |
|---|---|
| Node.js | v24.21.0 |
| npm | 11.19.0 |
| Git | 2.56.0.windows.1 |
| GitHub CLI | 2.102.0 |
| Firebase CLI | 15.32.1 |

## 4. Hosting baseline

| Setting | Value |
|---|---|
| Firebase project display name | SunumVesa |
| Project ID | sunumvesa |
| SlideVesa site ID | sunumvesacons |
| Other site (do not deploy) | sunumvesa |
| Plan at acceptance | Spark |
| Public site | https://sunumvesacons.web.app/ |

The preferred initial site name `vesasunum` was reserved elsewhere. The CLI subsequently created `sunumvesacons`. The alternate existing site `sunumvesa` is not our deployment destination. The project ID and site ID must not be confused.

## 5. Acceptance evidence

| Check | Result | Evidence |
|---|---|---|
| Firebase account and project | PASS | Product Owner CLI output |
| Correct Hosting site created | PASS | CLI success message and Console screenshot |
| Both sites present | PASS | Console screenshot (the final original CLI table had overlapping lines) |
| Spark plan | PASS | Console screenshot |
| Toolchain installed | PASS | Version output |
| Git remote / branch / identity | PASS | Terminal output |
| Other project isolation | PASS (owner-confirmed) | Product Owner declaration |
| Analytics setting | NOT VERIFIED / non-blocking | Hosting screenshot did not show Analytics settings |
| Product Owner final approval | PASS | Explicit acceptance in project conversation |

## 6. Open items and decisions

| ID | Item | Classification | Follow-up |
|---|---|---|---|
| S0-01 | Analytics enabled/disabled state not independently verified | Non-blocking | No Analytics SDK is required. If configuration must be audited, check Console project settings; do not enable Analytics merely for this check. |
| S0-02 | Firebase CLI update notice (15.32.1 → 15.38.1 at the time) | Optional maintenance | Keep the working CLI unless compatibility/security requires an approved update. A global update can affect other local projects. |
| S0-03 | Global Firebase default account changed during login:use | Operational note | Always select the intended account and project explicitly for deployment; no repeat isolation test required by owner at closure. |

The earlier noisy CLI site-list output was superseded for acceptance by a clear Hosting Console screenshot. No new Hosting site or account change is needed in Sprint 2.

## 7. Closure

**Sprint 0: PASS / COMPLETED.** Accepted on the basis of the reported CLI results, screenshot and explicit Product Owner approval. Analytics remained unverified and was accepted as non-blocking. Runtime application deployment was out of scope.

Next sprint: Sprint 1 — Monorepo & Project Foundation (subsequently completed; see [Sprint1.md](Sprint1.md)).

This public-safe report intentionally excludes personal email addresses, local machine paths, credentials, authentication URLs, raw logs and private task material. It records the historical acceptance, not a fresh audit of the local machine or Firebase account.
