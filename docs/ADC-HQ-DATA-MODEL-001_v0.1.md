# ADC HQ — Canonical Logical Data Model & Migration Design
**Document ID:** ADC-HQ-DATA-MODEL-001  
**Version:** 0.1  
**Status:** DRAFT — PROVIDER-NEUTRAL DESIGN; NOT IMPLEMENTED  
**Date:** 5 December 2026  
**Authority:** ADC Master Constitution V1.0; CEO-approved PSB-001 V0.1, PRD-001 V0.1 and RBAC-001 V0.1; CEO decisions recorded separately  
**Depends on:** ADC-HQ-API-CONTRACT-001 V0.1; ADC-HQ-TRACEABILITY-001 V0.4; ADC-HQ-SECURITY-TEST-PLAN-001 V0.1

> This document is a design proposal only. It does not select or authorize a database, cloud vendor, identity provider, API runtime, storage service, AI provider, billing, account creation, credentials, production implementation, merge, or deployment. Constitution V1.0 is unchanged. All original sources and historical versions remain preserved.

## 1. Purpose and design boundaries

Define a canonical logical data model before vendor selection. The model must support the ADC HQ product scope while keeping frontend, API/backend, database, identity, AI provider, file storage and 3D renderer replaceable.

The initial human roles are CEO and Guest. Agent is a system principal, not a human role. The initial roster contains AG-001 through AG-012; AG-013 and AG-014 remain archived. The model must not impose a permanent 12-agent ceiling because the approved PRD/Blueprint support an expandable workforce, but adding agents or changing identity/authority requires CEO-controlled configuration and audit.

The established 14-section Agent Profile structure is preserved as versioned profile content. This document does not redefine those sections.

## 2. Canonical modeling rules

1. **Stable identity:** use opaque, non-semantic IDs. Never derive authority from an ID, URL, display name or client-supplied field.
2. **Tenant/resource scope:** every private business resource carries an explicit organization/tenant scope and ownership or parent-resource scope, even in the single-CEO initial deployment.
3. **Trusted identity:** map external identity-provider subjects to internal user records. Do not use provider-specific user IDs as business primary keys.
4. **Separation of principals:** human users, AI agents and service processes are distinct principal types.
5. **Default deny:** every new resource, field, endpoint and operation is denied unless an explicit server policy allows it.
6. **Versioned records:** agent profiles, prompts/instructions, outputs, knowledge documents and important configuration are versioned; approved versions are immutable.
7. **Explicit state transitions:** task, approval, handoff, agent and publication state changes are validated server-side and audited.
8. **No inferred approval:** silence, timeout, UI state or agent recommendation never means CEO approval.
9. **Operational truth:** Virtual Office activity is derived from persisted, attributable operational events. Animation timers cannot create business activity.
10. **Secret separation:** store only a protected secret reference in business records. Never store plaintext credentials in browser data, ordinary tables, logs, exports or Guest DTOs.
11. **UTC timestamps:** persist event times in UTC; display local time only at presentation.
12. **Soft archive first:** destructive deletion is unavailable until retention, reference integrity, backup and recovery policy are approved and tested.

## 3. Logical domains and entities

The following is the canonical logical inventory. Field names are proposed stable contract names; physical types and vendor-specific DDL are deferred until a separate CEO database/runtime decision.

### 3.1 Organization and identity

| Entity | Required fields / purpose | Key constraints |
|---|---|---|
| organizations | organization_id, display_name, status, created_at | Identity/name changes are CEO-controlled; unresolved Az Creative vs AI DIGITAL CREATIVE AGENCY naming conflict must not be silently resolved |
| users | user_id, organization_id, email_normalized, display_name, account_status, created_at, updated_at | Human accounts only; unique normalized email within the applicable identity boundary |
| external_identities | identity_id, user_id, provider_key, provider_subject, verified_at, created_at | Unique provider_key + provider_subject; provider-neutral internal user_id |
| role_assignments | assignment_id, user_id, role_code, scope_type, scope_id, granted_by_user_id, granted_at, revoked_at | Only CEO and Guest are initial human roles; Guest cannot grant or elevate roles |
| auth_sessions | session_id, user_id, identity_id, session_kind, issued_at, expires_at, revoked_at, revoke_reason, last_seen_at | Finite technical token/session lifetime; server-side revocation; do not force a CEO business-level session expiry |
| guest_invitations | invitation_id, intended_email_normalized, token_hash, created_by_user_id, created_at, expires_at, consumed_at, revoked_at | CEO-created, one-time, intended-email-bound, token stored only as a hash, revocable |
| guest_session_policy | policy_version, absolute_duration_seconds, refresh_allowed, activation_requirements | Required value: 300 seconds; refresh_allowed=false; changes require CEO approval |
| authentication_events | event_id, user_id nullable, session_id nullable, event_type, result, occurred_at, request_id, safe_metadata | Append-oriented security record; never store raw passwords, tokens or recovery secrets |

Guest activation time is the successful activation time, not invitation creation time. For every Guest request the server must validate identity, account status, invitation consumption, revocation and absolute expiry. The expiry is activation time + exactly 300 seconds. No refresh operation may extend it.

CEO technical access tokens remain finite and revocable. CEO has no forced business-level session expiry requirement. Selected-session revocation, revoke-all, logout, account disable and documented emergency recovery must be supported.

### 3.2 Agent workforce and task-scoped authorization

| Entity | Required fields / purpose | Key constraints |
|---|---|---|
| agents | agent_id, organization_id, agent_code, display_name, title, department_code, lifecycle_state, current_profile_version_id, created_at, archived_at | Unique agent_code; initial seed AG-001..AG-012; AG-013/014 archived |
| agent_profile_versions | profile_version_id, agent_id, version_number, the_14_section_profile, created_by, created_at, change_reason | Immutable versions; retain the existing 14-section profile structure |
| agent_capabilities | capability_id, agent_id, capability_code, description, enabled, version | Capability declaration is not permission to execute a tool |
| agent_tool_grants | grant_id, agent_id, task_id, tool_code, allowed_operations, data_scope, granted_by_user_id, granted_at, expires_at, revoked_at, approval_event_id | Task-scoped; least privilege; explicit resource scope; expiry/revocation checked on every tool call |
| agent_runtime_records | runtime_id, agent_id, task_id, run_id, runtime_state, started_at, ended_at, provider_config_id nullable, safe_result_ref | A runtime record is evidence of a real run; no synthetic avatar activity |

AG-001 may coordinate, prepare plans, check administrative completeness and recommend next steps. AG-001 cannot approve, override specialist judgment, authorize spending, publish externally or replace CEO authority. AG-010 performs substantive QA when assigned; AG-001's administrative check is not a QA pass.

### 3.3 Projects, tasks, runs and handoffs

| Entity | Required fields / purpose | Key constraints |
|---|---|---|
| projects | project_id, organization_id, project_code, name, objective, background, audience, success_criteria, priority, lifecycle_state, owner_user_id, created_at, archived_at | CEO-controlled create/update/archive; preserve project ID and history |
| tasks | task_id, project_id, title, objective, input_brief, assigned_agent_id nullable, priority, deadline_at nullable, state, created_by_user_id, created_at, updated_at | Every task belongs to a project; actor and transition checked server-side |
| task_dependencies | dependency_id, task_id, depends_on_task_id, dependency_type, created_at | No self-dependency or dependency cycle |
| task_events | event_id, task_id, prior_state, next_state, actor_type, actor_id, reason, occurred_at, request_id | Append-oriented transition history; invalid transitions denied |
| task_runs | run_id, task_id, agent_id, run_state, started_at, finished_at, attempt_number, input_snapshot_ref, result_ref, error_code | Bounded execution; idempotency and retry rules; no automatic paid fallback |
| handoffs | handoff_id, project_id, task_id, sender_agent_id, recipient_agent_id, next_goal, context_summary, reference_refs, approved_result_ref, unresolved_issues, priority, deadline_at, state, created_at | Contains the required Project ID, sender/recipient, goal, references, approved result, unresolved issues and priority/deadline |
| handoff_decisions | decision_id, handoff_id, decided_by_user_id, decision, reason, decided_at, evidence_ref, request_id | Only CEO can formally approve/revise/hold/cancel; next-agent handoff only after recorded CEO approval |

Task states must preserve the Constitution's official vocabulary: BACKLOG, ASSIGNED, IN PROGRESS, SUBMITTED, UNDER REVIEW, REVISION, APPROVED, HANDED OFF, COMPLETED, ON HOLD and CANCELLED. State transition rules must be explicit and actor-aware. A recommendation or agent submission cannot set APPROVED.

### 3.4 Private communication, approvals and outputs

| Entity | Required fields / purpose | Key constraints |
|---|---|---|
| chat_rooms | room_id, organization_id, agent_id, created_by_user_id, room_state, created_at | Private CEO-agent communication; Guest denied |
| chat_messages | message_id, room_id, sender_principal_type, sender_principal_id, message_type, body_ref_or_text, created_at, correlation_id | Text-only initial scope; access checked for every read; never included in Guest response |
| approval_requests | approval_id, organization_id, target_type, target_id, target_version_id, requested_action, requested_by_type, requested_by_id, state, created_at | A request is not a decision; target version must be explicit |
| approval_decisions | decision_id, approval_id, decided_by_user_id, decision, reason, decided_at, target_version_hash, confirmation_ref, step_up_ref, request_id | Formal decision is CEO-only; immutable evidence; decision options validated per target |
| outputs | output_id, project_id, task_id, output_type, title, category, access_classification, lifecycle_state, current_version_id, created_at, archived_at | Categories ON GOING, DONE and LISTED retained; access policy separate from category |
| output_versions | output_version_id, output_id, version_number, immutable_file_ref, content_hash, created_by_type, created_by_id, created_at, source_refs, qa_state | Immutable version; hash and provenance; never overwrite an approved version |
| publications | publication_id, output_id, output_version_id, destination, publication_state, approved_by_user_id, approved_at, published_at, external_reference | Publication is separate from output status; external publication requires CEO approval and evidence |

Approval decisions must record actor, decision, timestamp, exact target object/version, target version hash, reason and request/correlation ID. Publication must never be inferred from LISTED alone unless a separate publication record proves the action.

### 3.5 Knowledge, notifications and files

| Entity | Required fields / purpose | Key constraints |
|---|---|---|
| knowledge_items | knowledge_id, organization_id, title, knowledge_type, classification, lifecycle_state, current_version_id, owner_user_id | Classification and scope checked server-side |
| knowledge_versions | knowledge_version_id, knowledge_id, version_number, content_ref, content_hash, source_ref, created_by, created_at | Immutable version and source provenance |
| knowledge_access_grants | grant_id, knowledge_id, principal_type, principal_id, allowed_operations, scope, granted_by, expires_at, revoked_at | Explicit least-privilege grant; Guest default deny |
| file_assets | file_id, storage_object_ref, classification, owner_scope, media_type, byte_size, content_hash, created_by, created_at, archived_at | Private by default; metadata and byte download each re-authorized |
| notifications | notification_id, recipient_user_id, event_ref, notification_type, safe_summary, read_at, created_at | CEO-private by default; Guest notices require a separate sanitized allowlist |
| export_jobs | export_id, requested_by_user_id, scope, state, started_at, completed_at, manifest_ref, integrity_hash | CEO-only, confirmed and audited; export must not include secrets |

### 3.6 Audit, operational events and Virtual Office

| Entity | Required fields / purpose | Key constraints |
|---|---|---|
| audit_events | event_id, occurred_at, actor_type, actor_id, actor_role, action, resource_type, resource_id, result, reason_code, request_id, safe_before_metadata, safe_after_metadata, previous_integrity_hash, integrity_hash | Append-only to application principals; protected from update/delete; no secret or full confidential content |
| security_events | security_event_id, occurred_at, actor_type, actor_id nullable, event_type, result, reason_code, request_id, safe_metadata | Includes denied access, IDOR attempts, escalation attempts, revocation and authentication failures |
| operational_events | operational_event_id, occurred_at, event_type, agent_id nullable, project_id nullable, task_id nullable, run_id nullable, source_event_ref, public_status_candidate, classification | Created only from persisted, attributable business events |
| guest_office_projection | projection_id, generated_at, projection_version, public_agent_entries, public_department_entries, source_watermark | Server-generated explicit allowlist only; no direct internal-object serialization |
| office_projection_entries | projection_id, public_agent_ref, agent_display_name, public_avatar_ref, department_display_name, high_level_status, public_presence_animation | Allowed Guest fields only; no project/task IDs, titles, prompts, chat, client, finance or private metrics |

Allowed Guest fields are limited to approved display name, public avatar/visual asset, public department display name, high-level status and safe presence animation. High-level status is mapped from validated persisted events. New fields are denied by default. Guest-facing activity is a separate projection, not direct access to audit_events or operational_events.

### 3.7 Provider-neutral AI configuration and usage

| Entity | Required fields / purpose | Key constraints |
|---|---|---|
| providers | provider_id, provider_key, display_name, adapter_contract_version, enabled, health_state | Provider identity is configuration, not agent identity |
| models | model_id, provider_id, model_key, capability_metadata, enabled | Provider/model capability and availability are explicit |
| provider_configs | provider_config_id, provider_id, model_id, non_secret_config, secret_reference, selected_by_user_id, selected_at, state | Never store plaintext API key; server-side secret manager reference only |
| provider_usage_records | usage_id, provider_id, model_id, task_id, run_id, measured_at, input_units, output_units, quota_state, cost_amount nullable, currency nullable | Record actual measured usage; no estimated cost presented as fact |
| provider_events | provider_event_id, provider_id, event_type, normalized_error_code, occurred_at, retry_after nullable, safe_metadata | Timeout, rate-limit, quota exhaustion and outage normalized; bounded retries |
| orchestration_policies | policy_id, policy_version, max_parallel_runs, timeout_budget, retry_budget, context_policy, approval_rules, enabled | Centralized policy; no self-approval or unbounded fan-out |

Agent profile, memory, task and permissions must not depend on any specific AI provider. Provider calls occur server-side through a replaceable adapter. The provider adapter must normalize structured output, tool-call proposals, capabilities, timeout/cancellation, quota/rate-limit response, usage metadata, health state and errors. No automatic paid fallback.

### 3.8 Backup and recovery

| Entity | Required fields / purpose | Key constraints |
|---|---|---|
| backup_jobs | backup_id, requested_by_user_id, backup_scope, state, started_at, completed_at, encryption_method, manifest_ref, checksum, storage_ref | CEO-triggered/approved; encrypted; server-side; never claim backup verified before restore drill |
| restore_jobs | restore_id, backup_id, requested_by_user_id, state, started_at, completed_at, validation_report_ref, maintenance_lock_ref | CEO-only, step-up/confirmation, isolated validation before replacing live data |

Backup storage vendor, encryption/key custody, retention, restore-point objectives and destination remain open decisions. Do not delete or migrate source data until backup integrity and restore are demonstrated.

## 4. Relationship summary

- Organization 1—many users, agents, projects, knowledge items and provider configurations.
- User 1—many role assignments, sessions, invitations created, chat messages, approvals and audit events.
- Agent 1—many profile versions, capabilities, tool grants and runtime records.
- Project 1—many tasks, outputs and handoffs.
- Task 1—many dependencies, task events, runs, handoffs, messages and output versions through their parent objects.
- Output 1—many immutable versions and publication records.
- Approval request 1—zero or many decision records only where the policy permits multiple attempts; each final decision remains immutable and attributable.
- Operational events feed a server-generated Guest projection; the Guest projection never grants access back to internal resources.

## 5. API validation and schema rules

The API contract remains the stable boundary. The implementation specification should be OpenAPI 3.1 plus JSON Schema 2020-12 (or a demonstrably equivalent validator), generated from one canonical source where practical.

Mandatory validation rules:
- Reject unknown properties on write DTOs (equivalent of `additionalProperties: false`).
- Allowlist writable fields per endpoint; never mass-assign database rows from request bodies.
- Validate UUID/opaque ID format, enum values, string lengths, array sizes, pagination bounds, timestamps, content types and maximum request bytes.
- Normalize and validate email server-side; never trust a client-provided verified flag.
- Reject client-supplied role, actor, owner, organization, permission, approval state, audit fields, secret references and server timestamps unless a specific trusted endpoint defines them.
- Validate task/approval/handoff state transitions against actor authority and prior state.
- Validate resource scope after authentication and before reading/serializing data.
- Validate file size, media type, extension, content hash and download permission on every request.
- Validate both provider request and provider response against bounded schemas; treat model output as untrusted input.
- Return safe error envelopes with stable error code and request_id; do not expose SQL, stack traces, provider raw errors, secrets or existence of private resources.
- Apply rate limits, timeouts, idempotency keys and bounded retry budgets at the server boundary.
- Guest response DTO must be constructed from an explicit field allowlist; schema additions are denied until reviewed and tested.

## 6. Guest DTO — normative allowlist

The Guest API returns a separate response model, never an internal Agent/Task/Project object.

Allowed:
- `agent_display_name`
- `agent_avatar_ref` (public-safe asset reference only)
- `department_display_name`
- `high_level_status` (Idle, Working, Reviewing, Waiting Approval, Completed, Error, only when supported by a real event)
- `public_presence_animation` (a safe presentation value derived from the validated high-level status)
- `projection_generated_at` and `projection_version`

Explicitly forbidden:
- agent_id where it enables internal lookup; agent profile, system prompt, private memory or tool grants
- project/task/run IDs, titles, descriptions, deadlines, client references or internal metrics
- chat messages, attachments, knowledge content, output drafts or private output URLs
- internal audit/security event IDs, reason details or correlation metadata not explicitly sanitized
- provider/model configuration, prompts, quota details, costs, finance, credentials, tokens or secret references
- user emails, account/session/invitation data and internal settings

The Guest route must not accept arbitrary project, task, agent or resource IDs. Guest remains disabled until AT-RBAC-01..15 and all negative security tests pass and CEO separately authorizes activation.

## 7. Audit event contract

Minimum event envelope:
- event_id
- occurred_at (UTC)
- actor_type: CEO | GUEST | AGENT | SYSTEM
- actor_id (internal opaque identifier; nullable only for unauthenticated security events)
- actor_role (trusted server-resolved role; nullable for unauthenticated)
- action
- resource_type
- resource_id (opaque internal ID; omitted from Guest views)
- result: SUCCESS | DENIED | ERROR
- reason_code (safe stable code)
- request_id
- safe_before_metadata / safe_after_metadata (allowlisted metadata only)
- previous_integrity_hash / integrity_hash (or equivalent protected integrity mechanism)

Audit policy:
- append-only to application actors; ordinary API roles cannot update/delete audit events.
- audit access is CEO-only and itself audited.
- log both successful sensitive actions and denied security-relevant attempts.
- never log passwords, bearer tokens, API keys, recovery codes, raw secret values or full confidential content.
- ensure transactionally consistent audit evidence for approval, permission, publication, revocation and sensitive lifecycle changes.
- integrity mechanism and retention period require a separate implementation decision; hash linkage alone is not claimed to be tamper-proof against a privileged database administrator.

## 8. Migration strategy — provider-neutral

1. Keep this logical model separate from vendor-specific DDL. Select the database only through a separate CEO technical decision.
2. Use ordered, immutable migration files with unique IDs, checksums, author, purpose and dependency metadata.
3. Record applied migrations in a migration ledger. Never silently edit an applied migration; create a forward migration.
4. Prefer expand → backfill → verify → contract. Destructive/contract migrations require explicit review, verified backup and rollback/restore plan.
5. Apply schema changes to an isolated test database first; run structural, authorization, migration replay and rollback/restore tests.
6. Every private table/resource requires explicit deny-by-default authorization policy before it can be exposed through an API.
7. If the selected database supports row-level security, enable it for every private table and test direct database access as CEO, Guest, agent task principal and unauthenticated actor. API middleware is not a substitute for database policy.
8. Keep business logic and API DTOs independent from database-specific row shape.
9. Export canonical records and immutable file manifests in a documented portable format; prove restore into an isolated target before destructive changes.
10. Keep migration scripts, schema snapshots, tests and rollback notes in version control. Do not run migrations against a live service until the CEO approves the environment and execution.

## 9. Initial executable test groups

These are required test definitions, not evidence of execution.

- **MODEL-01:** foreign-key and organization/resource scope integrity.
- **MODEL-02:** unique agent_code, email identity and version number constraints.
- **MODEL-03:** immutable agent profile, output version, approval decision and audit event records.
- **MODEL-04:** valid and invalid task state transitions, including no agent/AG-001 self-approval.
- **MODEL-05:** handoff requires explicit CEO approval evidence before next-agent execution.
- **MODEL-06:** Guest DTO schema rejects every non-allowlisted property and nested internal object.
- **MODEL-07:** Guest absolute expiry is activation + 300 seconds; refresh cannot extend it.
- **MODEL-08:** revocation, logout and account disable invalidate subsequent requests with stale tokens.
- **MODEL-09:** default-deny for new endpoints, tables, fields and unknown actions.
- **MODEL-10:** agent tool grants are task-scoped, time-bounded, revocable and resource-scoped.
- **MODEL-11:** audit event is written for sensitive success and security-relevant denial; ordinary principals cannot mutate it.
- **MODEL-12:** output versions and approval target hashes cannot be silently replaced.
- **MODEL-13:** provider quota/timeout/failure holds the task; no paid fallback or false success.
- **MODEL-14:** Guest office status changes only from persisted operational events.
- **MODEL-15:** migration replay, checksum drift detection, backup manifest validation and isolated restore.

These model tests supplement, and do not replace, PRD AC-001..AC-015, AT-RBAC-01..AT-RBAC-15 and the additional negative security scenarios. Each test must capture exact build SHA, environment, actor, request_id, expected/actual result and reproducible evidence.

## 10. Traceability and required gates

| Source requirement | Model support | Required proof |
|---|---|---|
| PRD FR-AUTH-001..004 | users, identities, roles, sessions, invitations, revocation | CEO login, Guest invite/activation, expiry and revocation tests |
| PRD FR-AG-001..004 | agents, profile versions, capabilities, grants | initial roster, 14-section profile, lifecycle and scope tests |
| PRD FR-CHAT-001..004 | chat rooms/messages | CEO-only text chat, persistence and Guest denial |
| PRD FR-PROJ-001 / FR-TASK-001 | projects, tasks, dependencies, events, runs | lifecycle, scope, dependency and actor tests |
| PRD FR-WF-001..003 / FR-APR-001..002 | handoffs, approval requests/decisions | Constitution workflow, CEO gate, immutable decision evidence |
| PRD FR-OUT-001..002 | outputs, versions, publications | ON GOING/DONE/LISTED, version immutability and publication gate |
| PRD FR-3D-001..005 | operational events and Guest projection | real-event mapping, sanitized view and 2D fallback |
| PRD FR-SET-001..002 / FR-AI-001..004 | provider/model registry, secret references, grants, usage | adapter contract, secret scan, quota/error and tool scope tests |
| PRD FR-OPS-001..003 | audit, notifications, backup/restore | audit integrity, notification policy, restore drill |
| RBAC AT-RBAC-01..15 | identity, policy scopes, Guest projection, security events | exact source scenarios run server-side and all pass |

No row in this document is marked IMPLEMENTED or TESTED. All model and migration work remains DRAFT until implemented and evidenced.

## 11. Open decisions (not silently resolved)

- Database vendor/hosting and exact migration dialect.
- API runtime/hosting and identity provider.
- Step-up/MFA mechanism compatible with Rp0 and CEO device.
- Email delivery/invitation method that does not introduce paid SMTP or billing.
- Secret manager and encrypted backup destination/key custody.
- Audit integrity mechanism, retention and deletion policy.
- File storage provider and private-download mechanism.
- AI provider/model selection and data-use/privacy acceptance.
- Guest public asset hosting and cache-control policy.
- Production environment, release procedure and separate CEO deployment approval.

## 12. Status and next work

**Current document status:** DRAFT — provider-neutral logical design only.  
**Schema implementation:** NOT STARTED / NOT VERIFIED.  
**Migrations:** NOT CREATED / NOT RUN.  
**OpenAPI/JSON Schema:** NOT GENERATED / NOT VALIDATED.  
**Guest DTO:** DESIGN PROPOSED; NOT IMPLEMENTED.  
**Audit/event schema:** DESIGN PROPOSED; NOT IMPLEMENTED.  
**Executable model/security tests:** NOT CREATED / NOT RUN.  
**Provider selection or service connection:** NOT AUTHORIZED by this document.  
**Guest activation:** DISABLED.  
**Production code merge/deployment:** NOT AUTHORIZED by this document.

Next sequence: CEO review of this draft → separate OpenAPI/JSON Schema artifact → database-specific migration proposal only after vendor decision → isolated executable model and negative security tests → staged implementation PRs with independent review and explicit CEO merge/deployment gates.
