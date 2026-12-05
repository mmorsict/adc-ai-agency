# ADC HQ — Requirements Traceability Matrix
**Document ID:** ADC-HQ-TRACEABILITY-001  
**Version:** 0.3  
**Status:** CODE-BASELINE INSPECTED — IMPLEMENTATION GAPS MAPPED  
**Date:** 5 December 2026  
**Authority:** ADC Master Constitution V1.0; CEO-approved PSB-001 V0.1, PRD-001 V0.1, RBAC-001 V0.1

## 1. Approval and source register
| Source | Approval / status | Handling |
|---|---|---|
| ADC Master Constitution V1.0 | Governing authority | Immutable in this work |
| ADC Master Project Recall V2.1 | Continuity source | Preserve historical record |
| ADC-HQ-PSB-001 V0.1 | CEO-APPROVED (5 Dec 2026) | Original unchanged; separate approval record |
| ADC-HQ-PRD-001 V0.1 | CEO-APPROVED (5 Dec 2026) | Original unchanged; separate approval record |
| ADC-HQ-RBAC-001 V0.1 | CEO-APPROVED (5 Dec 2026) | Original unchanged; separate approval record |
| ADC-HQ-TA-001 V0.1 | Source recommendation / technical choices not yet selected | Preserve; not vendor authorization |
| ADC-HQ-TA-001 V0.2 | DRAFT | Architecture reconciliation; vendor/service decisions remain gated |
| Repository main | Inspected at `ddb10758935aec14e084a8d1e2911c5df14bfcea` | Baseline only; do not modify main in this checkpoint |

## 2. Code baseline inspected
Files directly inspected on `main`:
- `README.md`: calls repository milestone A0 PWA foundation; explicitly says login, RBAC, backend/database, AI execution, chat, approval, project/output persistence, Three.js 3D and production security are not implemented.
- `index.html`: app shell, 15 navigation routes, script and stylesheet references.
- `app.js`: frontend-only state in localStorage key `adc_hq_data`; 12 seeded agents; local forms for projects, outputs, approvals, knowledge, notifications, BI transactions, memory and settings; local activity log; JSON export; no server API, authentication, database, chat runtime or real orchestration.
- `styles.css`: responsive mobile layout and horizontal bottom navigation; not proof of device-level PWA install or production accessibility.
- `wrangler.jsonc`: static asset configuration only; no Worker API or database bindings.
- `.github/workflows/qa.yml`: Node 20 workflow running `npm test`.
- `package.json`: `npm test` uses Node built-in test runner.
- `tests/agent-management.test.js`: 10 local prototype regression tests.

## 3. Current implementation truth
| Capability | Current code evidence | Status |
|---|---|---|
| Responsive shell and navigation | index.html, styles.css, app.js route map | IMPLEMENTED in frontend |
| 12-agent seed and dynamic local management | app.js INITIAL_AGENTS, renderAgents, lifecycle handlers | IMPLEMENTED locally |
| Agent ID monotonicity/archive/reload recovery | app.js; tests/agent-management.test.js | TESTED by existing unit tests |
| Projects | renderProjects + local form handlers | LOCAL PROTOTYPE ONLY |
| Output Library | renderOutputs | LOCAL METADATA ONLY; no file storage |
| Approval Center | renderApprovals + data-dec handler | LOCAL RECORD ONLY; no secure approval authority |
| Knowledge Base | renderKnowledge | LOCAL REFERENCE INDEX ONLY |
| Notifications/activity | localStorage records | LOCAL ONLY; not protected server audit |
| Business Intelligence | local transaction array | LOCAL MANUAL INPUT ONLY |
| Virtual Office | renderVirtualOffice department grid | 2D PLACEHOLDER; no 3D or live state |
| Automation Center | static MANUAL/PLANNED labels | NOT AUTOMATED |
| CEO Control Center | informational notice | NOT AUTHENTICATION OR CONTROL PLANE |
| Agent Memory | manual local notes | NOT CONNECTED TO AGENT RUNTIME |
| Backup/export | browser JSON download | LOCAL EXPORT ONLY; restore/backup verification not present |
| Settings | local company/currency fields | LOCAL ONLY |
| CEO/Guest authentication | README and app code | NOT IMPLEMENTED |
| Server-side RBAC / database policies | no backend/API/database in inspected baseline | NOT IMPLEMENTED |
| Chat and AI provider adapter | no endpoint/runtime in inspected baseline | NOT IMPLEMENTED |
| Orchestration and handoff | no backend workflow engine | NOT IMPLEMENTED |
| 3D Virtual Office | no Three.js integration | NOT IMPLEMENTED |
| Production security/monitoring | no backend security controls | NOT IMPLEMENTED |

## 4. PRD acceptance criteria mapping
All acceptance criteria remain mandatory. Status below reflects the inspected baseline, not an assumption of completion.

| ID | Required outcome (short label) | Current mapping / implementation target | Status |
|---|---|---|---|
| AC-001 | CEO authentication | No auth in app; identity/session provider + CEO login route | NOT IMPLEMENTED |
| AC-002 | Guest authentication and restricted role | No Guest auth; invitation and session lifecycle service | NOT IMPLEMENTED |
| AC-003 | Guest direct endpoint isolation | No backend endpoints; deny-by-default server middleware and negative tests | NOT IMPLEMENTED |
| AC-004 | Guest sanitized office view | Current office is static local department grid; dedicated allowlist Guest DTO endpoint required | NOT IMPLEMENTED |
| AC-005 | 12-agent registry and correct identity/status | Seed registry exists locally; server persistence, governance, and state consistency absent | PARTIAL — LOCAL ONLY |
| AC-006 | CEO-agent text chat and persisted history | No chat UI/API/runtime or persistent server history | NOT IMPLEMENTED |
| AC-007 | Project/task lifecycle and output | Projects and outputs are local metadata only; task model, state machine, file storage and persistence absent | PARTIAL — LOCAL ONLY |
| AC-008 | CEO approval gate | Local button changes status; no authenticated actor, immutable decision record, or server gate | NOT IMPLEMENTED |
| AC-009 | Complete handoff record | No handoff model/workflow | NOT IMPLEMENTED |
| AC-010 | Output categories and history | Output metadata list only; no file/version/history lifecycle | PARTIAL — LOCAL ONLY |
| AC-011 | 3D state truthfulness | 2D static placeholder, no operational event binding | NOT IMPLEMENTED |
| AC-012 | 2D fallback | Responsive 2D shell exists; complete feature-equivalent fallback not verified | PARTIAL |
| AC-013 | Provider error/quota behavior | No provider adapter/runtime/quota monitor | NOT IMPLEMENTED |
| AC-014 | Secret scan | Current inspected app has no AI keys; automated repository secret scanning not evidenced | PENDING |
| AC-015 | Audit log coverage | Browser-local activity list only; protected server audit absent | NOT IMPLEMENTED |

## 5. RBAC acceptance tests — required test suite
The approved RBAC source defines 15 security acceptance tests. None is considered passed by the current frontend unit tests. The existing 10 tests are not RBAC tests.

| ID | Scenario family from RBAC source | Required implementation/test evidence | Status |
|---|---|---|---|
| AT-RBAC-01 | Guest opens Virtual Office | Authenticated Guest receives only sanitized office projection | NOT IMPLEMENTED |
| AT-RBAC-02 | Guest direct Agent Management access | Server denies route/API; UI redirect alone is insufficient | NOT IMPLEMENTED |
| AT-RBAC-03 | Guest sends message to agent chat endpoint | Server denies; agent receives no message | NOT IMPLEMENTED |
| AT-RBAC-04 | Guest changes project/resource identifier | IDOR test proves no private record returned | NOT IMPLEMENTED |
| AT-RBAC-05 | Direct access to restricted/private resource | Negative endpoint and attachment authorization tests | NOT IMPLEMENTED |
| AT-RBAC-06 | Client attempts role/privilege escalation | Trusted role source; client-supplied CEO/admin ignored; audit event | NOT IMPLEMENTED |
| AT-RBAC-07 | Role/permission modification | CEO-only server policy and audit event | NOT IMPLEMENTED |
| AT-RBAC-08 | Role separation / agent identity | Agent is system entity, not human login role; role-boundary tests | NOT IMPLEMENTED |
| AT-RBAC-09 | Internal audit access/tampering | Guest denied; audit integrity and CEO-only access verified | NOT IMPLEMENTED |
| AT-RBAC-10 | Revoked/stale session | Revocation effective on subsequent API requests | NOT IMPLEMENTED |
| AT-RBAC-11 | Default-deny and scope enforcement | Missing/invalid identity, role, permission or resource scope denied | NOT IMPLEMENTED |
| AT-RBAC-12 | Agent tool/data scope | Agent cannot use unassigned tool or read out-of-scope data | NOT IMPLEMENTED |
| AT-RBAC-13 | Private/unapproved output exposure | Guest cannot access private or merely unlisted output | NOT IMPLEMENTED |
| AT-RBAC-14 | Audit protection / sensitive action trace | Append-protected event evidence; Guest cannot view internals | NOT IMPLEMENTED |
| AT-RBAC-15 | Credential exposure | No plaintext credential in frontend bundle, responses, logs or repository | NOT IMPLEMENTED |

The detailed expected outcomes remain governed by RBAC-001 V0.1. This matrix is a mapping aid, not a replacement for the approved test source.

## 6. Existing tests and evidence
The inspected test file contains 10 tests:
1. 12 initial agents seed as DRAFT.
2. Agent IDs increase and are not reused after archive/restore.
3. Rename preserves permanent Agent ID.
4. Activation blocked until all 14 profile sections are complete.
5. Complete profile plus explicit local CEO confirmation permits prototype activation.
6. Agent ID/lifecycle persists across simulated localStorage reload.
7. Corrupt localStorage falls back to safe DRAFT agents.
8. All 15 application routes render expected headings.
9. Static asset exclusions include docs/tests/package metadata.
10. Android responsive navigation CSS markers exist.

These tests establish local prototype regression only. They do not establish authentication, server authorization, database persistence, real Android execution, PWA installation, AI runtime, 3D rendering, or production readiness.

## 7. Architecture and implementation gates
- No service/vendor has been silently approved by PSB/PRD approval.
- TA choices requiring a separate technical decision: PWA delivery choice; Three.js; static hosting; backend/database/auth; Gemini Developer API conditions; Android browser development workflow; native APK deferral.
- Architecture must remain replaceable and server-authoritative. No provider secret in frontend or repository.
- Candidate backend must support server-side auth, resource-scoped authorization, database policy/RLS or equivalent, audit, session revocation, secure secrets, backup/restore, and no automatic paid fallback.
- If a free tier requires billing or a payment method, it is not used under the current Rp0 constraint.
- Gemini AI Plus does not imply API credits. Free-tier privacy restrictions must be reviewed before any confidential/client/internal data is sent.

## 8. Implementation sequence and exit criteria
| Stage | Work | Exit evidence |
|---|---|---|
| A0 closeout | Repository baseline, app shell, CI, Android/PWA checks | Reproducible test report; Android evidence; PWA status recorded |
| A1 architecture gate | Approve specific stack and data/security boundaries | Signed technical decision record; current quota/privacy/region/backup/billing review |
| A2 identity & RBAC | CEO email login, invitation-only Guest, server-side policies, session lifecycle, audit | AT-RBAC-01..15 + PRD AC-001..004 pass; Guest remains disabled pending explicit enable |
| A3 operational core | Agent registry, projects/tasks, chat, approvals, handoff, output versions | AC-005..010 pass; full CEO workflow trace |
| A4 AI adapter/orchestrator | Provider abstraction, server-side secrets, quota/error handling, controlled one-agent workflow | AC-013/014 pass; one controlled task; CEO approval retained |
| A5 Virtual Office | Three.js 3D, real state binding, Guest DTO, 2D fallback | AC-011/012 pass; Android performance and state truthfulness evidence |
| A6 hardening | Backup/restore, monitoring, rate limits, recovery, accessibility, audit | AC-015, security regression, restore drill, release checklist pass |

## 9. Open blockers
1. Technical service/provider selection and explicit CEO decision record.
2. Current official quota, region, privacy, backup, and billing verification before connecting services.
3. No production auth/backend/database exists in the inspected main baseline.
4. Guest activation remains blocked until all security tests pass and CEO separately enables it.
5. PWA install and full Android lifecycle evidence remain incomplete; RUN Issue #10 remains open.
6. No production merge/deployment without separate explicit CEO approval.

## 10. Status discipline
CEO-APPROVED is a decision state; IMPLEMENTED is code presence; TESTED is named reproducible evidence; DEPLOYED is confirmed release. These states must never be conflated.
