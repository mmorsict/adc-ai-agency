# ADC HQ — Security Acceptance Test Plan
**Document ID:** ADC-HQ-SECURITY-TEST-PLAN-001 | **Version:** 0.1  
**Status:** DRAFT — TEST CASE DESIGN, NOT EXECUTED  
**Authority:** CEO-approved ADC-HQ-RBAC-001 V0.1

## 1. Test execution policy
All tests must run against server endpoints and database policies, not only UI navigation. Use isolated synthetic accounts, synthetic records and non-production credentials. Record build SHA, environment, request_id, timestamp, actor role, expected result, actual result and evidence. No real client or confidential data in test fixtures.
Guest must remain disabled until all 15 tests pass, Guest payload allowlist is reviewed, security negative tests pass, audit integrity is checked, and CEO separately authorizes activation.

## 2. Exact approved RBAC acceptance tests
| Test ID | Source scenario | Expected result | Required implementation evidence |
|---|---|---|---|
| AT-RBAC-01 | Guest opens Virtual Office | Scene and high-level status display; no internal details | Guest-only endpoint returns explicit allowlist projection |
| AT-RBAC-02 | Guest attempts Agent Management page | Server denies; not merely UI redirect | Direct API and route request denied for Guest |
| AT-RBAC-03 | Guest sends message to agent chat endpoint | Request denied; no message processed by agent | Chat endpoint authz test and proof no task/message side effect |
| AT-RBAC-04 | Guest changes project_id/resource_id in URL/API | No private data returned | IDOR matrix across project, file, chat, output IDs |
| AT-RBAC-05 | Guest requests private attachment | Download/view denied | Authorization check on every file metadata and byte request |
| AT-RBAC-06 | Guest attempts role change in request body | Role unchanged; attempt logged | Ignore client role fields; immutable trusted role assignment + audit |
| AT-RBAC-07 | Guest inspects Virtual Office network response | No prompt, chat, client data, task detail, financial data or credentials | Raw response/schema allowlist inspection and secret scan |
| AT-RBAC-08 | CEO sends instruction to agent | Allowed according to agent permission and recorded | CEO auth, scoped agent tool policy and audit |
| AT-RBAC-09 | CEO changes configuration/permissions | Allowed after validation and recorded | CEO-only policy, step-up/confirmation and audit |
| AT-RBAC-10 | Guest account disabled or session revoked | Subsequent access fails | Server-side revocation checked on each request; stale token test |
| AT-RBAC-11 | New endpoint added without policy | Denied until explicit policy exists | Default-deny middleware/DB policy test for unknown endpoint |
| AT-RBAC-12 | Agent attempts action outside task permission | Tool/backend denies and records event | Task-scoped tool grant and data-scope enforcement |
| AT-RBAC-13 | Guest accesses public/sanitized output not enabled | Denied by default | No public output route or explicit feature flag disabled |
| AT-RBAC-14 | Guest opens internal audit log | Denied; only sanitized activity feed may be visible | Separate Guest projection; internal audit endpoint denies |
| AT-RBAC-15 | Credentials stored and frontend inspected | No plaintext credential in source bundle, browser response or public repository | Secret scanning, built asset scan, response scan, repo scan |

## 3. Additional CEO session and lifecycle tests
- Guest invite is created by CEO only, bound to intended email, one-time and revocable.
- Guest activation requires CEO approval and intended-email verification.
- Guest absolute expiry equals activation time + 5 minutes; invitation creation time does not start the session timer.
- Guest has no refresh path that extends the 5-minute absolute lifetime.
- Logout, explicit revoke, account disable and emergency invite revoke block the next API request, including use of a previously issued token.
- CEO is not forced to log out by a business-level expiry policy; technical tokens remain finite and revocable.
- CEO can revoke selected session and all sessions; sensitive actions require explicit confirmation and step-up verification.

## 4. Additional threat-driven negative tests
- Direct URL/API access to every CEO-only route while unauthenticated and as Guest.
- IDOR across projects, tasks, attachments, chats, outputs, knowledge and backups.
- Privilege escalation by role, permission, owner_id, user_id, actor_type, or tool fields in request body/query/header.
- Guest payload leakage via nested object, error response, pagination, websocket/realtime message, cache, source map or browser storage.
- Prompt, system instruction, chat, internal reasoning, client and finance data leakage.
- Stale token after logout, expiry, selected-session revoke, revoke-all, Guest disable, and invitation revoke.
- Agent tool overreach and cross-task/cross-project data access.
- Audit tampering, deletion, replay, duplicate idempotency and missing denied-event record.
- Rate-limit bypass, brute force, malformed JSON, oversized body, mass assignment and unsafe file download.

## 5. Test evidence record template
| Field | Required value |
|---|---|
| Test ID / build SHA | Exact test ID and immutable commit SHA |
| Environment | Isolated test environment; never production credentials |
| Actor | Unauthenticated / CEO / Guest / Agent task principal |
| Request | Method/path and redacted request body |
| Expected | Exact policy outcome |
| Actual | HTTP status, safe response code, side-effect check |
| Audit | Event ID/request ID and integrity check |
| Evidence | CI run URL, test output, sanitized screenshot/log |
| Result | PASS / FAIL / BLOCKED / NOT RUN |

## 6. Release gate
All AT-RBAC-01..15 must PASS. Any FAIL or NOT RUN blocks Guest activation. Security reviewer verifies no Guest payload leakage and no stale session acceptance. CEO then makes a separate explicit Guest activation decision. Passing tests alone do not activate Guest.

## 7. Current execution status
NOT EXECUTED. Current repository main has no backend/auth/database implementation. Existing 10 Node prototype tests do not count toward these 15 RBAC acceptance tests.