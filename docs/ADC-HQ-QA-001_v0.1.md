# ADC-HQ-QA-001 — Automated Regression Test Baseline

- **Document ID:** ADC-HQ-QA-001
- **Version:** 0.1
- **Status:** CI VERIFIED — automated tests pass on main; Android device QA pending
- **Scope:** Frontend Agent Management local prototype
- **Repository:** `mmorsict/adc-agent-hq`

## Purpose

Create a repeatable, zero-dependency regression test suite for the current browser-local Agent Management implementation. Tests use Node.js built-in test and VM modules; no paid service, API key, or external test package is required.

## Test coverage

1. Initial AG-001 through AG-012 are seeded as DRAFT.
2. Agent IDs progress monotonically after creation, archive, and restore.
3. Restore returns an archived agent to INACTIVE without changing its ID.
4. Rename changes Custom Name while preserving Agent ID.
5. Activation is blocked when required profile fields are incomplete.
6. A complete profile plus explicit confirmation permits ACTIVE state in the local prototype.
7. Agent ID sequence and activity records survive a simulated localStorage reload.
8. Corrupt localStorage JSON falls back to a usable DRAFT directory and alerts the user instead of crashing the application.
9. All 15 application module routes render their expected page headings.
10. Project documentation, tests, and package metadata are excluded from public static assets.
11. Android responsive navigation and horizontal scrolling rules are present in the stylesheet.

## Execution

```bash
npm test
```

GitHub Actions runs the same suite on branch pushes and pull requests targeting `main`.

## Limitations

- These are automated logic regression tests, not Android physical-device QA.
- The harness simulates browser APIs; it does not test real Chrome/PWA installation, touch behavior, layout, accessibility, or device storage quotas.
- localStorage remains device/browser-local and is not a secure or persistent backend.
- No authentication, server-enforced RBAC, database, atomic multi-user allocator, AI runtime, or orchestration is created by this test baseline.
- Static CSS checks do not prove real-device rendering or touch behavior.
- A passing test suite does not establish production readiness.
- Android RUN/EVALUATE still requires CEO device interaction and screenshots or observed results.

## Acceptance status

All 10 automated regression and smoke tests passed in GitHub Actions on main commit `f25b0642b5b0f3e882f4123a5a152f4761ab3550` (4 December 2026). Android QA remains a separate required checkpoint and has not yet been executed on the CEO's physical device.
