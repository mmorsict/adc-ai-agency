# ADC HQ — Requirements Traceability Matrix
**Document ID:** ADC-HQ-TRACEABILITY-001 | **Version:** 0.4  
**Status:** APPROVED-SOURCE TRACEABILITY — CODE GAPS CONFIRMED  
**Date:** 5 December 2026

## 1. Approval baseline
PSB-001 V0.1, PRD-001 V0.1 and RBAC-001 V0.1 are CEO-approved by explicit decision. Their original files remain unchanged. Constitution V1.0 remains supreme and unchanged. Vendor/service decisions remain separate.

## 2. Current code baseline
Inspected main SHA: ddb10758935aec14e084a8d1e2911c5df14bfcea. Files inspected: README.md, index.html, app.js, styles.css, wrangler.jsonc, package.json, .github/workflows/qa.yml, tests/agent-management.test.js.
- Frontend/localStorage shell with 15 routes and responsive navigation: implemented.
- Local agent registry seeded with 12 agents and local lifecycle/profile editing: implemented; existing tests cover local behavior.
- Projects, outputs, approvals, knowledge, notifications, activity, BI, agent memory and settings: local browser prototype only.
- Backup/export: browser JSON export only; no server backup/restore verification.
- Virtual Office: static 2D department grid; no 3D engine or real operational state feed.
- Backend/database/authentication/server RBAC/chat/AI runtime/task orchestration/protected audit/file storage: not implemented in inspected main baseline.

## 3. PRD AC-001..AC-015 mapping
| ID | Required outcome | Main baseline status |
|---|---|---|
| AC-001 | CEO authentication | NOT IMPLEMENTED |
| AC-002 | Guest authentication and restricted role | NOT IMPLEMENTED |
| AC-003 | Guest direct endpoint isolation | NOT IMPLEMENTED — no backend |
| AC-004 | Guest sanitized Virtual Office view | NOT IMPLEMENTED — current view is static local 2D only |
| AC-005 | 12-agent registry and correct identity/status | PARTIAL — local seed/registry only |
| AC-006 | CEO-agent text chat and persisted history | NOT IMPLEMENTED |
| AC-007 | Project/task lifecycle and output | PARTIAL — local project/output metadata only; no real task engine |
| AC-008 | CEO approval gate | PARTIAL — local status buttons only; no server authority/audit |
| AC-009 | Complete handoff record | NOT IMPLEMENTED |
| AC-010 | Output categories and history | PARTIAL — local metadata only; no files/immutable versions |
| AC-011 | 3D state truthfulness | NOT IMPLEMENTED — no 3D or event-bound avatar state |
| AC-012 | 2D fallback | PARTIAL — responsive shell exists; feature parity not verified |
| AC-013 | Provider error/quota behavior | NOT IMPLEMENTED |
| AC-014 | Secret scan | PENDING — no API key found in inspected frontend, but no evidenced full secret-scan gate |
| AC-015 | Audit log coverage | NOT IMPLEMENTED — local activity list is not protected server audit |

## 4. Exact RBAC AT-RBAC-01..15 mapping (from approved RBAC source pages 5–6)
| ID | Exact source scenario | Expected result | Main baseline status |
|---|---|---|---|
| AT-RBAC-01 | Guest opens Virtual Office | Scene and high-level status appear; no internal detail | NOT IMPLEMENTED |
| AT-RBAC-02 | Guest attempts Agent Management page | Server denies, not just UI redirect | NOT IMPLEMENTED |
| AT-RBAC-03 | Guest sends message to agent chat endpoint | Request denied; agent processes no message | NOT IMPLEMENTED |
| AT-RBAC-04 | Guest changes project_id/resource_id in URL/API | No private data returned | NOT IMPLEMENTED |
| AT-RBAC-05 | Guest requests private file attachment | Download/view denied | NOT IMPLEMENTED |
| AT-RBAC-06 | Guest attempts role change in request body | Role unchanged; attempt logged | NOT IMPLEMENTED |
| AT-RBAC-07 | Guest inspects Virtual Office network response | No prompt, chat, client data, task detail, finance or credentials | NOT IMPLEMENTED |
| AT-RBAC-08 | CEO sends instruction to agent | Allowed according to agent permissions and recorded | NOT IMPLEMENTED — no chat/runtime backend |
| AT-RBAC-09 | CEO changes configuration/permissions | Allowed after validation and recorded | NOT IMPLEMENTED — no server identity/authorization |
| AT-RBAC-10 | Guest account disabled or session revoked | Subsequent access fails | NOT IMPLEMENTED |
| AT-RBAC-11 | New endpoint added without policy | Denied until explicit policy exists | NOT IMPLEMENTED |
| AT-RBAC-12 | Agent attempts action outside task permission | Tool/backend denies and records | NOT IMPLEMENTED |
| AT-RBAC-13 | Guest accesses public/sanitized output not enabled | Denied by default | NOT IMPLEMENTED |
| AT-RBAC-14 | Guest opens audit log | Denied; only sanitized activity feed may be visible | NOT IMPLEMENTED |
| AT-RBAC-15 | Credentials stored and frontend inspected | No plaintext credential in source bundle, browser response or public repo | NOT TESTED — automated scan not evidenced |

## 5. Existing CI coverage
Existing tests/agent-management.test.js contains 10 tests for local agent seed, ID sequence, rename, profile activation gate, local activation, localStorage reload, corrupt localStorage fallback, route rendering, static asset exclusions and responsive nav CSS markers. They are prototype regression tests only. None of AT-RBAC-01..15 is currently executable against a backend.

## 6. Architecture dependencies
Service-neutral API contract: ADC-HQ-API-CONTRACT-001 V0.1. Security test plan: ADC-HQ-SECURITY-TEST-PLAN-001 V0.1. Technical vendor selection: TA-001 V0.3 draft; not approved. Guest DTO, session revocation, DB policy and server audit must be implemented before Guest is considered.

## 7. Completion conditions
- AC-001..015 each have executable tests and pass evidence.
- AT-RBAC-01..15 each have executable server/API tests and pass evidence.
- Additional negative tests cover direct API access, IDOR, privilege escalation, attachment access, stale sessions, payload leakage, audit tampering and credential exposure.
- Android physical tests and PWA install status are recorded; RUN Issue #10 remains open until its evidence requirements are met.
- Guest remains disabled until every security gate passes and CEO separately authorizes activation.
- Production merge/deployment requires separate explicit CEO approval.