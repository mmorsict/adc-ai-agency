# ADC HQ — Requirements Traceability Matrix
**Document ID:** ADC-HQ-TRACEABILITY-001  
**Version:** 0.1  
**Status:** WORKING BASELINE — PARTIAL; PSB/PRD SOURCE GAP OPEN  
**Date:** 5 December 2026  
**Authority:** ADC Master Constitution V1.0

## 1. Status definitions
- VERIFIED: source or implementation directly inspected.
- CEO-APPROVED: explicit CEO decision recorded.
- CEO-REPORTED: reported by CEO; not independently reproduced.
- IMPLEMENTED: code exists; does not imply tested.
- TESTED: named test executed with evidence.
- PENDING: not yet completed.
- UNVERIFIED: exact source/evidence unavailable.
- BLOCKED: cannot proceed safely until dependency is resolved.

## 2. Source register
| Source | Current status | Notes |
|---|---|---|
| ADC Master Constitution V1.0 | Source uploaded and available | Governing authority; no amendment in this work |
| ADC Master Project Recall V2.1 | Source uploaded and available | Continuity baseline; not a substitute for PSB/PRD |
| ADC-HQ-RBAC-001 V0.1 | CEO-APPROVED | Approval recorded 5 Dec 2026 |
| ADC-HQ-TA-001 V0.1 | DRAFT | Preserved; not service approval |
| ADC-HQ-PSB-001 V0.1 | UNVERIFIED | Exact source not located in accessible Project/Library search |
| ADC-HQ-PRD-001 V0.1 | UNVERIFIED | Exact source not located in accessible Project/Library search |
| ADC HQ repository main | VERIFIED snapshot | Commit ddb10758935aec14e084a8d1e2911c5df14bfcea at audit |
| Android RUN Issue #10 | OPEN / CEO-REPORTED | Physical-device evidence not independently reproduced in this record |

## 3. Governance traceability
| Requirement | Source | Specification | Implementation location | Test/evidence | Status |
|---|---|---|---|---|---|
| CEO final authority; agents subordinate | Constitution V1.0 | RBAC V0.1; TA V0.2 §1, §6 | To be mapped during implementation | Approval/audit workflow | PENDING |
| Human-in-the-Loop and formal approval | Constitution V1.0 | TA V0.2 §6 | Existing app modules require audit | End-to-end task lifecycle test | PENDING |
| Preserve historical versions | Constitution / project continuity | Approval record; TA V0.2 §12 | Git history/docs | Verify V0.1 unchanged | PENDING |
| Zero additional capital | Constitution / project continuity | TA V0.2 §2, §9 | No billing configuration changes | Billing review before integration | CEO-APPROVED constraint |
| Android-first | Constitution / project continuity | TA V0.2 §2, §10 | Frontend responsive shell | Android device QA | CEO-REPORTED baseline; new QA PENDING |
| Company identity conflict unresolved | Project continuity | Explicitly not decided | No identity rename | Document consistency scan | PENDING |

## 4. RBAC traceability
| Requirement | Source | Spec reference | Implementation | Test | Status |
|---|---|---|---|---|---|
| CEO and Guest are initial human roles; Agent is separate | RBAC V0.1 | §2–4 | Server policy and schema | AT-RBAC-08, 09, 12 | PENDING |
| Default deny / least privilege | RBAC V0.1 | §4, §8 | Central backend guard + DB policy | AT-RBAC-02..07, 11, 13, 14 | PENDING |
| Guest sanitized Virtual Office only | RBAC V0.1 | §5–7 | Dedicated Guest DTO endpoint | AT-RBAC-01, 07 | PENDING |
| No Guest chat/project/private files | RBAC V0.1 | §6–8 | Endpoint/resource authorization | AT-RBAC-03..05 | PENDING |
| No Guest role escalation | RBAC V0.1 | §8 | Trusted role assignment only | AT-RBAC-06 | PENDING |
| Agent tool permissions scoped per task | RBAC V0.1 | §3, §8 | Tool policy registry | AT-RBAC-12 | PENDING |
| Session revocation/disable works | RBAC V0.1 | §8–9 | Session registry/revocation | AT-RBAC-10 | PENDING |
| Audit protected | RBAC V0.1 | §8, §10 | Append-oriented audit storage | AT-RBAC-06, 09, 14 | PENDING |
| Private output remains disabled for Guest | RBAC V0.1 | §6, §7, §11 | No public output route by default | AT-RBAC-13 | PENDING |
| Credentials not exposed | RBAC V0.1 | §5, §8, §12, §14 | Server-side secrets | AT-RBAC-15 | PENDING |
| CEO email sign-in | Later CEO decision | TA V0.2 §3.1 | Identity provider pending | CEO sign-in + recovery tests | CEO-APPROVED; implementation PENDING |
| Guest invite requires CEO approval | Later CEO decision | TA V0.2 §3.2 | Invite workflow pending | Unauthorized invite/activation tests | CEO-APPROVED; implementation PENDING |
| Guest View Only and 5-minute session | Later CEO decision | TA V0.2 §3.2 | Server-side absolute expiry/revocation | Expiry boundary and direct API tests | CEO-APPROVED; implementation PENDING |
| CEO no forced expiry; secure revocation | Later CEO decision | TA V0.2 §3.1 | Session/token policy pending | Revoke current/all sessions tests | CEO-APPROVED; implementation PENDING |
| Sensitive actions require step-up | Later CEO decision + RBAC §9 | TA V0.2 §3.1, §8 | Re-auth/MFA pending | Step-up bypass tests | PENDING |

## 5. Repository baseline observations
- Main branch inspected at commit ddb10758935aec14e084a8d1e2911c5df14bfcea.
- Current tracked files include index.html, app.js, styles.css, manifest.webmanifest, sw.js, README.md, wrangler.jsonc, a QA workflow, tests, and documentation.
- The README baseline describes backend/database, CEO/Guest authentication, server-side RBAC, live AI runtime, and integrated 3D office as not yet implemented.
- The repository is therefore a frontend/PWA foundation, not a verified production multi-agent backend.
- Existing automated QA and CEO-reported Android visual module tests are not substitutes for the 15 server-side RBAC tests.

## 6. Unresolved blockers
1. Exact PSB-001 and PRD-001 sources: BLOCKED for full scope traceability. Do not infer their contents.
2. Technical service selection: PENDING CEO approval; TA candidates are not final.
3. Real auth/backend/DB implementation: PENDING architecture gate.
4. Guest activation: BLOCKED until AT-RBAC-01..15 pass and CEO explicitly enables Guest.
5. Production deployment: BLOCKED pending review and separate explicit CEO approval.

## 7. Next work
1. Obtain exact PSB-001 and PRD-001 source documents from the CEO/Project Library.
2. Inspect existing app code and tests against this matrix.
3. Map each acceptance test to an executable automated test and server endpoint.
4. Implement backend identity/authorization only after service architecture is approved.
5. Run regression and physical Android QA; record evidence without overstating status.
