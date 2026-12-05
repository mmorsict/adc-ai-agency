# ADC HQ — Technical Architecture & Technology Selection
**Document ID:** ADC-HQ-TA-001  
**Version:** 0.2  
**Status:** DRAFT — FOR CEO REVIEW / IMPLEMENTATION BASELINE NOT LOCKED  
**Date:** 5 December 2026  
**Supersedes:** None; TA V0.1 is preserved unchanged  
**Governance:** ADC Master Constitution V1.0  
**Approved access baseline:** ADC-HQ-RBAC-001 V0.1 + CEO approval record dated 5 December 2026

## 1. Purpose and authority
This revision reconciles the technical design with the CEO-approved RBAC baseline and subsequent CEO decisions. It is a technical proposal, not a constitutional amendment and not approval to create cloud accounts, configure production services, enable billing, or deploy.

Authority order: Constitution V1.0; exact CEO-approved PSB/PRD sources when available; later explicit CEO decisions; approved RBAC; this architecture; implementation.

**Source limitation:** Exact PSB-001 and PRD-001 source files were not located in the accessible Project/Library search during this checkpoint. Their contents are UNVERIFIED. No requirements are invented on their behalf. Scope decisions depending on those files remain provisional until originals are inspected.

## 2. Non-negotiable design principles
- Android-first; all CEO workflows must be usable in a mobile browser.
- Zero additional capital; no paid plans, payment methods, billing, subscriptions, or paid API usage without separate explicit CEO approval.
- Constitution-first and CEO final authority.
- Human-in-the-Loop; semi-manual orchestration and CEO approval for consequential handoffs.
- Default deny, least privilege, server-side authorization, scoped agent tools.
- Secrets never in frontend bundles, browser storage, Git history, Guest payloads, or public logs.
- Provider portability: agent profiles, instructions, memory, tools, and data scopes are independent of the AI provider.
- Preserve Virtual Office 3D as a product objective; provide a usable 2D fallback for devices without suitable WebGL performance.
- Observable reality: agent status/animation must reflect recorded operational state, never fabricated activity.
- Preserve history and data; no destructive migration without backup, review, and explicit authorization.

## 3. Identity, session, and authorization baseline
### 3.1 CEO
- Email-based sign-in.
- No forced business-level account/session expiry policy.
- Technical access tokens must have finite lifetimes and refresh/revocation controls; persistent CEO experience must not become an immortal bearer token.
- CEO can view/manage private workspace and exercise constitutional authority.
- High-risk actions require explicit confirmation and step-up verification (re-authentication plus MFA/passkey where a free, supported method is available).
- Controls: current-session logout, revoke selected session, revoke all sessions, disable account, recovery path, and audit event.
- Protect against accidental CEO lockout. Never allow a Guest or untrusted client request to disable/revoke CEO authority.

### 3.2 Guest
- Invitation-only; created/invited under CEO control and requires CEO approval.
- View Only; no chat, instructions, project details, private outputs, settings, exports, user management, approvals, or internal logs.
- Five-minute absolute session window begins at successful activation.
- Invitation token is one-time and short-lived; activation must be bound to intended invite identity where technically possible.
- No Guest refresh-token extension. Enforce expiry and revocation server-side on every request; a browser timer alone is not security.
- Emergency revoke-all Guest sessions and invitations.
- Guest receives only a dedicated server-generated allowlisted Virtual Office DTO: display name, public avatar/asset, public department display name, safe high-level status, and safe public-presence animation. Never send internal records and hide them client-side.
- Do not enable Guest until all 15 RBAC acceptance tests pass and CEO authorizes activation.

### 3.3 Agent
- Agent is not a human login role.
- Agent identity, profile, SOP, provider/model selection, memory, and tool/data permissions are separate.
- Each task receives only minimum relevant context.
- Every tool call checks agent identity, task scope, permission, and approval gate.

## 4. Proposed logical architecture (not yet service-approved)
| Layer | Candidate | Responsibility | Required boundary |
|---|---|---|---|
| Client | Mobile-first PWA | CEO/Guest UI, chat, dashboards, office shell | No privileged secrets; UI is not security |
| 3D | Three.js / WebGL 2 candidate | Virtual Office, avatars, rooms, camera, animation | Consumes server-approved status projections |
| Static hosting | Cloudflare Pages Free candidate | Static frontend delivery | No secret storage; no billing without CEO approval |
| Backend/API | Supabase Edge Functions candidate | Authorization, business logic, orchestration, validation | Verify identity, role, resource scope on every request |
| Identity | Supabase Auth candidate | Email sign-in and sessions | Trusted server-side role assignment and revocation |
| Database | Supabase PostgreSQL candidate | Relational records, policies, audit metadata | Default-deny RLS plus server authorization |
| Realtime | Supabase Realtime candidate | Chat/status updates | Authorization on channels and payloads |
| AI provider | Gemini Developer API candidate, replaceable | Model inference | Server-side adapter; privacy/terms gate |
| Source control | GitHub | Canonical source/version history | Branch/PR review; no secrets |

These are candidates carried forward from TA V0.1, not selected or approved services. Before account creation or integration, verify current regional eligibility, quota, privacy terms, free-tier limits, inactivity behavior, backup/restore, and billing defaults. If a service requires payment details or paid usage, stop and seek explicit CEO approval.

## 5. AI Provider Adapter — mandatory architecture
Agent code must never call a vendor SDK/API directly. Route model operations through:
**ADC Orchestrator → Universal Provider Adapter → Provider Registry → Model Registry → provider implementation.**

Minimum interface capabilities:
- text generation;
- structured output / schema-constrained response;
- tool/function-call request and result handling;
- streaming only where provider and client support it;
- model capability discovery;
- timeout, retry, quota/error normalization;
- provider health and availability reporting.

Provider/model configuration must be server-side and independently selectable per agent, subject to CEO policy. Gemini remains the default provider until the CEO changes it. Provider fallback is disabled unless CEO-approved. Credentials stay in server-side secret storage. No confidential client, financial, credential, or sensitive internal data may be sent to a free-tier model until its current data-use terms are reviewed and explicitly accepted by the CEO.

## 6. Orchestration and Human-in-the-Loop
1. CEO submits instruction.
2. Backend authenticates CEO and authorizes action.
3. Orchestrator creates/updates task with Project ID and lifecycle status.
4. Select one permitted agent; load only approved profile, SOP, references, and minimum task context.
5. Agent operates inside tool allowlist and returns structured output, sources, assumptions, limits, and next-step recommendation.
6. QA/specialist validation is recorded separately from CEO approval.
7. CEO approves, requests revision, holds, rejects, or cancels.
8. Handoff/external action occurs only after explicit CEO approval and permitted workflow.
9. Record audit trail and artifact version.

Uncontrolled parallel agents, autonomous long-running loops, and external publication are not default behavior.

## 7. Data domains and protection
Identity/access: users, roles, sessions, invitations, revocation, role audit. Agent registry: profiles, capabilities, tool permissions, provider/model references. Work management: projects, tasks, assignments, lifecycle events, handoffs. Communication: private chat rooms/messages/attachments. Approvals: requests, decisions, approved artifact versions. Outputs: drafts, versions, publication state. Knowledge: internal items, access rules, document references. System: integrations, provider configs, secret references, feature flags. Audit/security: append-oriented events and security events.

CEO-only by default. Guest accesses only a separate sanitized office projection. Secrets are never returned to any client. Every file read/download checks authorization independently.

## 8. Security enforcement
- Central policy/middleware; default deny.
- Verify session, role, resource scope, and action server-side on every protected request.
- RLS or equivalent database-level protection; never trust client role claims.
- Guest allowlist DTO generated server-side; deny unknown fields by default.
- Anti-IDOR and anti-privilege-escalation checks.
- Rate limits and brute-force protections.
- Revocation must stop subsequent requests even when a token was previously issued.
- Audit events are append-oriented and protected from ordinary user mutation.
- Generic errors must not reveal existence of private resources.
- Sensitive actions: confirmation, step-up verification, audit record.
- Secrets never enter source control or browser-visible config.
- No Guest activation before AT-RBAC-01..15 all pass.

## 9. Zero-capital operating constraints and known risks
- Free-tier limits can change; Rp0 is a target, not a guarantee.
- No automatic upgrade or paid fallback.
- Quota exhaustion must pause/degrade safely, never incur a charge.
- Supabase Free candidate risk: inactivity pause and no automatic backups; requires independent manual export and tested restore.
- Gemini free-tier privacy terms require explicit review before sensitive data use.
- Android/WebGL performance may require 2D fallback; 3D objective remains.
- Realtime failure may degrade to controlled polling.
- Provider outage/quota exhaustion pauses work or returns a clear failure; no unapproved provider switch.
- Backup failure blocks destructive operations until recoverability is restored.

## 10. Delivery phases and exit gates
| Phase | Deliverable | Exit gate |
|---|---|---|
| A0 | Repository integrity, mobile shell, routing, manifest | Existing data preserved; Android smoke test |
| A1 | Identity and RBAC | All 15 RBAC tests pass; no Guest leakage |
| A2 | Core operations: agents, tasks, chat, approvals, audit | CEO completes end-to-end controlled task and approval |
| A3 | Provider adapter | One agent completes controlled test; no frontend secret |
| A4 | 3D Virtual Office | Real status binding, Android performance, 2D fallback |
| A5 | Controlled multi-agent workflow | Traceable handoffs, scoped tools, QA and approval |
| A6 | Backup, recovery, monitoring, rate limits, accessibility | Restore and security/usability checklist pass |

No production deployment is implied by phase completion. Deployment requires a separate explicit CEO approval.

## 11. Decisions and source gaps
- **UNVERIFIED:** exact approved PSB-001 and PRD-001 content; retrieve originals before final requirements traceability.
- **PENDING CEO approval:** PWA/Three.js/Cloudflare Pages/Supabase/Gemini candidate selection and any service account configuration.
- **PENDING verification:** current provider quotas, data-use terms, SMTP/email verification feasibility, free MFA/passkey support, and backup/restore implementation.
- **APPROVED:** RBAC V0.1, as recorded in ADC-HQ-RBAC-001-APR-2026-12-05.
- **APPROVED by later CEO decision:** email CEO sign-in, invitation-only CEO-approved Guest, View Only, five-minute Guest session from activation, CEO no forced expiry, sensitive-action verification.

## 12. Version history
- V0.1 — 4 December 2026 — initial technical architecture draft; preserved unchanged.
- V0.2 — 5 December 2026 — draft reconciliation with CEO-approved RBAC and subsequent identity/session decisions; unresolved PSB/PRD and service selection remain explicit.
