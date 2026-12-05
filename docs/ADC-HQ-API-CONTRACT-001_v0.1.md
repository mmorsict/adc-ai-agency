# ADC HQ — Provider-Neutral API Contract
**Document ID:** ADC-HQ-API-CONTRACT-001 | **Version:** 0.1  
**Status:** DRAFT — SERVICE-INDEPENDENT CONTRACT  
**Date:** 5 December 2026  
**Authority:** Constitution V1.0; CEO-approved PSB/PRD/RBAC V0.1

## 1. Purpose
Define stable API boundaries before choosing a backend vendor. This is not an implementation or service authorization. All endpoints require HTTPS, schema validation, request size limits, rate limits, correlation IDs, and server-side authentication/authorization.

## 2. Global security rules
- Default deny. Missing, invalid, expired, revoked or unverifiable identity is denied.
- Role is loaded from trusted server-side identity data; never accept role/permissions from request body, URL or browser storage.
- Every resource access validates action and resource scope on the server.
- Guest routes are a separate projection, never internal objects filtered client-side.
- No secrets, API keys, system prompts, internal chat, private task details or confidential records in Guest response.
- Sensitive writes require explicit confirmation, step-up verification, idempotency key, and audit event.
- Never log credentials, tokens, raw secrets, or full confidential content.
- AI/provider calls occur server-side only and use bounded timeouts/retries/quota budgets.
- Agent is a system principal with task-scoped tool grants, not a human role.

## 3. Response conventions
- JSON UTF-8; timestamps UTC ISO-8601.
- Success envelope: data plus metadata containing request_id and server_time.
- Error envelope: stable code, safe message and request_id; never expose stack traces, secrets, internal SQL or provider raw errors.
- Cursor pagination is scope-checked. Mutations use idempotency keys where retries could duplicate actions.
- Client-supplied owner/role is never authoritative.

## 4. Authentication endpoints
| Method / path | Purpose | Access |
|---|---|---|
| POST /api/v1/auth/ceo/login | CEO email sign-in | Public, rate-limited |
| POST /api/v1/auth/ceo/logout | Revoke current CEO session | CEO session |
| POST /api/v1/auth/ceo/revoke-session | Revoke selected session | CEO + step-up |
| POST /api/v1/auth/ceo/revoke-all | Revoke all CEO sessions | CEO + step-up |
| POST /api/v1/auth/ceo/disable-account | Disable CEO account / emergency control | CEO + step-up; recovery documented |
| POST /api/v1/guest/invitations | Create one-time Guest invite | CEO + step-up |
| POST /api/v1/guest/activate | Consume invite and activate 5-minute session | One-time invite + intended email verification |
| POST /api/v1/guest/logout | Revoke Guest session | Guest session |
| POST /api/v1/guest/revoke | Emergency revoke Guest account/session/invite | CEO + step-up |

No Guest refresh endpoint. Guest expiry is absolute: activation timestamp + 5 minutes. Every request checks expiry and revocation.

## 5. CEO operational endpoints
| Method / path | Purpose | Access |
|---|---|---|
| GET /api/v1/ceo/dashboard | Operational dashboard | CEO |
| GET/POST /api/v1/agents | List/create agent | CEO |
| GET/PATCH /api/v1/agents/{agent_id} | Read/update profile | CEO |
| POST /api/v1/agents/{agent_id}/lifecycle | Activate/deactivate/archive/restore | CEO + confirmation |
| GET/POST /api/v1/projects | List/create project | CEO |
| GET/PATCH /api/v1/projects/{project_id} | Read/update project | CEO |
| GET/POST /api/v1/projects/{project_id}/tasks | List/create task | CEO |
| PATCH /api/v1/tasks/{task_id} | Assign/update task state | CEO |
| POST /api/v1/tasks/{task_id}/submit | Submit task result | Task-scoped agent principal |
| POST /api/v1/tasks/{task_id}/handoffs | Create handoff proposal | Authorized agent/CEO; CEO approval gate |
| GET/POST /api/v1/chat/rooms | CEO private chat rooms | CEO |
| GET/POST /api/v1/chat/rooms/{room_id}/messages | Private text messages | CEO |
| GET/POST /api/v1/approvals | List/create approval request | CEO |
| POST /api/v1/approvals/{approval_id}/decision | Approve/revise/hold/reject | CEO + explicit confirmation |
| GET/POST /api/v1/outputs | List/register output | CEO |
| POST /api/v1/outputs/{output_id}/versions | Add immutable output version | CEO |
| POST /api/v1/outputs/{output_id}/publication | Publish/list output | CEO + step-up |
| GET/POST /api/v1/knowledge/references | Manage knowledge references | CEO |
| GET /api/v1/notifications | CEO notifications | CEO |
| GET /api/v1/audit/events | Internal audit query | CEO; scoped and audited |
| POST /api/v1/backup/export | Start protected backup/export | CEO + step-up |
| POST /api/v1/backup/restore | Restore backup | CEO + step-up; maintenance lock |

## 6. Guest endpoints (allowlist-only)
| Method / path | Purpose | Access |
|---|---|---|
| GET /api/v1/guest/office | Sanitized Virtual Office projection | Active Guest only |
| GET /api/v1/guest/office/updates | Sanitized high-level status updates | Active Guest only |

Guest response is limited to explicitly approved display name, public avatar reference, department label and high-level status enum. No project/task identifiers, descriptions, clients, prompts, messages, private outputs, metrics, finance, settings, audit internals or credentials. New fields default to denied.

## 7. AI orchestration endpoints
| Method / path | Purpose | Access |
|---|---|---|
| POST /api/v1/tasks/{task_id}/run | Start bounded task run | CEO-authorized orchestration only |
| GET /api/v1/tasks/{task_id}/runs/{run_id} | Read run state | CEO; agent scoped to own run |
| POST /api/v1/tasks/{task_id}/runs/{run_id}/cancel | Cancel run | CEO |
| GET /api/v1/providers | Read provider capability/status metadata | CEO |
| PATCH /api/v1/providers/selection | Change provider/model selection | CEO + step-up |
| GET /api/v1/usage | Read quota/usage metadata | CEO |

Provider credentials are configured only through protected server-side secret handling. No client-side key-management endpoint.

## 8. Canonical data invariants
- Users and agents are separate entity classes. Initial human roles are CEO and Guest.
- Guest invitation is one-time, intended-email-bound, consumed once and revocable.
- Guest session stores activated_at, expires_at = activated_at + 5 minutes, revoked_at, invite_id and user_id.
- Every private resource includes owner/tenant scope, even for a single-CEO initial deployment.
- Agent tool grant includes agent_id, task_id, tool_id, allowed operation, data scope, expiry, granted_by and audit reference.
- Approval decision stores actor, decision, timestamp, artifact/version hash, reason and prior state.
- Handoff stores project/task ID, sender/recipient, goal, references, approved result, unresolved issues, priority/deadline and CEO approval evidence.
- Audit event stores event_id, timestamp, actor_id/type/role, action, resource type/id, result, reason code, request_id, safe before/after metadata and integrity linkage.
- Output versions are immutable; publication is a separate record and state.
- Virtual Office status derives from persisted operational events, not decorative animation timers.

## 9. State machines
Task lifecycle: BACKLOG → ASSIGNED → IN PROGRESS → SUBMITTED → UNDER REVIEW → APPROVED → HANDED OFF → COMPLETED; alternatives REVISION, ON HOLD, CANCELLED. Server validates every transition and actor authority.
Approval lifecycle: PENDING → APPROVED / REVISION / ON HOLD / REJECTED; only CEO may issue final decision.
Agent lifecycle: DRAFT → ACTIVE / INACTIVE / ARCHIVED; activation requires complete profile and CEO confirmation. Hard delete remains disabled until reference-integrity and archival policy exist.

## 10. Open implementation dependencies
- Specific identity/backend/database vendor selection.
- Email invitation delivery mechanism without paid SMTP.
- Step-up MFA/passkey feasibility under selected provider and zero-cost rule.
- File storage and encrypted backup destination.
- Server audit integrity mechanism.
- Data retention, deletion and recovery procedures.
- Executable OpenAPI/JSON Schema after implementation runtime is selected.