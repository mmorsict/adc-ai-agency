# ADC HQ — Controlled Execution Plan
**Document ID:** ADC-HQ-EXEC-PLAN-001  
**Version:** 0.1  
**Status:** WORKING PLAN — CEO AUTHORIZED EXECUTION, TECHNICAL BASELINES PENDING  
**Created:** 5 December 2026  
**Repository:** mmorsict/adc-agent-hq  
**Base commit:** ddb10758935aec14e084a8d1e2911c5df14bfcea

## 1. Authority and change control
This plan records the CEO's instruction in the project conversation on 5 December 2026 to continue implementation and make GitHub changes provided they remain aligned with the CEO's stated requirements and the ADC Master Constitution V1.0.

The CEO remains the final authority. This instruction authorizes staged repository work; it does not authorize overriding constitutional governance, changing the parent-company identity, enabling paid services, adding capital, exposing credentials, deleting historical records, or merging/deploying production changes without a separate explicit decision.

The Constitution V1.0 remains unchanged and supreme. This execution plan, technical specifications, code, and implementation notes are subordinate to it. Historical documents and versions must be preserved.

## 2. Source hierarchy
1. ADC Master Constitution V1.0 — governing organizational authority.
2. CEO-approved Product & System Blueprint (PSB) and Product Requirements Document (PRD), if their exact approved source files are available.
3. CEO decisions recorded after those baselines.
4. RBAC and Technical Architecture documents, subject to CEO approval and consistency with the sources above.
5. Repository implementation and test evidence.

A document's reference to another document as "approved" is not sufficient proof if the referenced source cannot be inspected. A draft document cannot be treated as an approved implementation baseline.

## 3. Verified starting point
- Main branch at start: `ddb10758935aec14e084a8d1e2911c5df14bfcea`.
- The repository has a PWA/frontend foundation and local browser data behavior.
- README describes backend/database, CEO/Guest authentication, server-side RBAC, live AI runtime, and integrated 3D office as not yet implemented.
- Existing automated QA baseline is recorded in the repository; automated tests do not replace Android physical-device QA.
- RUN issue #10 remains open and requires physical Android QA evidence.
- Constitution V1.0 and Master Project Recall V2.1 were available in the current project context and inspected.
- RBAC-001 v0.1 and TA-001 v0.1 are Library drafts. TA-001's document-control table calls PSB/PRD/RBAC "approved baselines" while the RBAC document itself says "DRAFT FOR CEO REVIEW". This is a documentation status conflict; it is not silently resolved here.
- Exact approved PSB-001 and PRD-001 source files have not yet been located/inspected in the accessible project Library search. Their detailed requirements therefore remain UNVERIFIED for this execution checkpoint.

## 4. CEO requirements captured for implementation planning
The following are recorded as requirements from the CEO's latest project decisions, subject to checking against the full approved blueprint:
- Android-first; mobile usability is mandatory.
- Zero additional capital. No paid plan, payment method, billing, subscription, or paid API usage without separate explicit CEO approval.
- Semi-manual operation and Human-in-the-Loop; the CEO retains final approval.
- AI provider portability through a backend adapter. Gemini remains the default provider until the CEO changes it.
- CEO sign-in by email.
- Guest access is invitation-only, requires CEO approval, is View Only, and is limited to five minutes after activation.
- CEO account has no forced account/session expiry policy; secure revocation and finite technical token handling must still prevent stale bearer access.
- Sensitive CEO actions require step-up verification and explicit confirmation.
- Guest must receive only a server-generated allowlisted sanitized view; no internal records may be sent to the Guest browser and hidden only in the UI.
- Logout, revoke session, revoke all sessions, disable account, and emergency Guest/invitation revocation are required controls.
- Preserve the Virtual Office 3D objective with a practical low-performance fallback; do not silently replace the intended product scope with a static dashboard.

## 5. Execution gates
### Gate 0 — Source and repository integrity
- Preserve main and all historical records.
- Work only on this feature/documentation branch until a reviewed PR exists.
- Inspect exact source documents, code, workflows, deployment configuration, and current tests.
- Do not modify RUN issue #10 or claim physical QA complete without evidence.

### Gate 1 — Baseline reconciliation
- Inspect Constitution V1.0, Master Recall V2.1, PSB, PRD, RBAC v0.1, TA v0.1, and repository.
- Produce a traceability matrix: source requirement → specification → implementation location → test/evidence → status.
- Record contradictions and unresolved requirements explicitly.
- No constitutional amendment is included in this work.

### Gate 2 — Specification drafts
- Prepare a new RBAC revision as a draft, preserving v0.1.
- Prepare a new Technical Architecture revision as a draft, preserving v0.1.
- Include CEO/Guest session rules, revocation, step-up verification, provider adapter, server-side enforcement, guest sanitization, backup/recovery, quota controls, Android constraints, and zero-cost limitations.
- Do not label any provider or service "approved" until the CEO's approval is recorded.
- Where PSB/PRD content is unavailable, mark traceability as UNVERIFIED rather than inventing requirements.

### Gate 3 — Technical implementation
- Implement in small, reviewable increments on feature branches.
- Keep secrets out of source control and frontend bundles.
- Do not create cloud projects, change account settings, connect paid services, or enable billing without explicit approval.
- Preserve current local data; do not clear storage or perform destructive migrations.
- Add automated tests for both allowed and denied paths, then run regression tests.

### Gate 4 — CEO review and Android verification
- Submit changes through a Pull Request; do not merge automatically.
- Provide exact changed-file list, risk summary, test results, and rollback notes.
- CEO performs/validates Android-specific acceptance where physical device interaction is required.
- Deployment is a separate gate after PR review and explicit approval.

## 6. Initial work sequence
1. Finish exact source-document discovery and repository inventory.
2. Reconcile constitutional and product requirements.
3. Draft RBAC and Technical Architecture revisions with unresolved points visibly marked.
4. Build a requirements-to-tests traceability matrix.
5. Propose implementation milestones and dependencies.
6. Begin implementation only after the applicable specification and technical decisions are stable.

## 7. Status vocabulary
- VERIFIED: supported by inspected source, code, or reproducible test evidence.
- CEO-REPORTED: reported by CEO but not independently reproduced in this execution.
- DRAFT: prepared but not approved.
- PENDING: work not yet completed.
- UNVERIFIED: evidence/source unavailable or insufficient.
- IMPLEMENTED: code exists; does not imply tests passed.
- TESTED: a named test was executed with recorded result; does not imply deployment.
- DEPLOYED: confirmed live deployment; does not imply production readiness.

## 8. Current checkpoint
- GitHub connection: available.
- Branch `docs/ceo-authorized-controlled-execution`: created from main.
- Main branch: unchanged by this checkpoint.
- Execution plan: draft; CEO approval not yet requested because this is an operational record of the CEO's instruction, not a change to constitutional policy.
- PSB/PRD exact source inspection: UNVERIFIED.
- RBAC/TA revisions: PENDING.
- Product code changes: NOT STARTED.
- PR/merge/deployment: NOT STARTED.

---
This document is a working execution record. It does not supersede the Constitution, PSB, PRD, or any CEO decision.
