# ADC HQ — Technical Architecture & Technology Decision
**Document ID:** ADC-HQ-TA-001  
**Version:** 0.3  
**Status:** TECHNICAL DECISION DRAFT — CEO SERVICE SELECTION REQUIRED  
**Date:** 5 December 2026  
**Authority:** ADC Master Constitution V1.0; CEO-approved PSB-001 V0.1, PRD-001 V0.1, RBAC-001 V0.1

## 1. Purpose and authority
This revision converts approved product/security requirements and current official service documentation into an implementation decision proposal. It does not activate services, create accounts/projects, configure billing, connect credentials, or authorize production data.

The CEO has approved PSB/PRD/RBAC baselines. That approval does not automatically approve any hosting, database, identity provider, AI API, or paid service. Rp0 additional capital remains binding.

## 2. Mandatory architecture requirements
- Android-first responsive PWA, with native APK deferred unless separately decided.
- Separate client, backend/API, database, identity, AI provider, and 3D presentation.
- Server-authoritative authentication/authorization; deny by default; resource scope; database RLS or equivalent.
- CEO email login; Guest invitation-only and CEO-approved, View Only, five-minute absolute session from activation.
- CEO no forced business-level expiry; finite technical tokens and server-side revocation.
- Sensitive actions require explicit confirmation and step-up verification.
- Guest gets only a dedicated allowlisted sanitized Virtual Office projection. No private/internal records are sent to the Guest browser.
- Protected audit events; task-scoped agent tools; secrets server-side only.
- Centralized controlled orchestrator, minimum relevant context, no uncontrolled parallel execution, no automatic paid fallback.
- Provider adapter separates agent identity/profile/instructions/tools/data scope from provider/model.
- Three.js/WebGL 2 Virtual Office remains a product objective; 2D fallback must preserve core functions.
- Backup/restore and data portability must be tested.
- No confidential/client/financial/internal secrets sent to a provider whose data-use terms have not been accepted.

## 3. Official service evidence checked 5 December 2026
### 3.1 Supabase Free candidate
Official pricing currently lists Free at $0, two active projects, 500 MB database, 5 GB egress, 1 GB file storage, 50,000 MAU, 2 million Realtime messages/month and 500,000 Edge Function invocations. It lists no automatic backups/PITR, 1-day log retention, no custom domains, and Free project pause after one week of inactivity. Source: https://supabase.com/pricing
Official Edge Function limits list Free wall-clock duration 150 seconds and CPU time 2 seconds, 256 MB memory. Source: https://supabase.com/docs/guides/functions/limits
Official pause guidance confirms inactivity-based pausing after low database activity over a 7-day period. Source: https://supabase.com/docs/guides/platform/free-project-pausing

Implications:
- Suitable only as a prototype/MVP candidate if pause risk is explicitly accepted.
- Must build manual encrypted export/backup and tested restore; platform automatic backups are not included.
- Must monitor quota and pause state; no production SLA is included.
- Guest 5-minute absolute expiry and revocation must be enforced by our own server policy, not assumed from generic login session behavior.
- If email delivery/invitation requires custom SMTP or paid add-ons, do not enable without separate CEO approval.

### 3.2 Cloudflare Pages / Workers Free candidate
Official Pages limits list 500 builds/month, one concurrent build, up to 20,000 files per Free site, 25 MiB maximum per individual asset; Pages Functions count against Workers quotas. Source: https://developers.cloudflare.com/pages/platform/limits/
Official Workers limits list Free 100,000 requests/day, 10 ms CPU per request, 128 MB memory and 50 subrequests/request. Source: https://developers.cloudflare.com/workers/platform/limits/

Implications:
- Pages is a plausible static frontend host candidate.
- Worker API logic must remain CPU-light and asynchronous; complex orchestration, heavy processing, or unbounded fan-out is inappropriate.
- Rate limits, request budgets, bounded retries, and graceful degradation are mandatory.
- Static hosting alone does not provide application identity, database policy, or protected audit.

### 3.3 Gemini Developer API
Official pricing page currently says Free tier includes limited model access and free input/output tokens, but submitted content may be used to improve Google products; Paid tier states content is not used for that purpose. Source: https://ai.google.dev/gemini-api/docs/pricing
Gemini AI Plus consumer subscription does not itself constitute Gemini Developer API credits.

Implications:
- Gemini API can only be a replaceable adapter candidate.
- No client secrets, confidential records, private client data, finance, or sensitive memory on free tier unless the CEO reviews and explicitly accepts the current terms.
- No paid fallback, prepaid credit, or billing activation.
- Runtime must stop/hold when quota is exhausted; no hidden charges.

## 4. Candidate stack comparison
| Layer | Candidate | Benefit | Risk / constraint | Decision |
|---|---|---|---|---|
| Frontend | Existing HTML/CSS/JS PWA foundation | Reuses current code; Android browser first | Needs auth/API and accessibility hardening | Preferred baseline; continue |
| 3D | Three.js / WebGL 2 | Browser-based 3D; portable | Mobile GPU/thermal/performance constraints | Preferred candidate; 2D fallback mandatory |
| Static hosting | Cloudflare Pages Free | Static delivery and documented Free limits | Account/region/domain settings; Pages Functions share Workers quotas | Candidate only |
| Backend/API | Supabase Edge Functions or Cloudflare Workers | Server-side logic and secrets | Supabase CPU cap; Workers 10 ms CPU cap; different operational tradeoffs | Decision required |
| Database | Supabase PostgreSQL Free | Relational data, RLS, SQL, Auth integration | Pause after inactivity; no automatic backup/PITR | Candidate only |
| Identity | Supabase Auth or separate provider | Email authentication and session primitives | Guest five-minute expiry, custom invitation, revocation and SMTP must be verified/implemented | Decision required |
| Realtime | Supabase Realtime or polling | Live agent/office status | Free quota; degrade to polling | Candidate only |
| AI | Gemini Developer API behind adapter | Current provider direction | Free-tier data-use restriction; quota/model changes; AI Plus != API credits | Candidate only; sensitive data blocked |
| Source control | GitHub private repo | Version history and CI | Main merge/release still gated | Existing approved workflow |
| File storage | Supabase Storage or controlled export | Output files/versioning | Free quota, backup and private object authorization | Decision required |

## 5. Proposed logical request flow
Browser PWA → HTTPS API boundary → authenticate identity → resolve trusted role → authorize action and resource scope → load minimum records → orchestrator/provider adapter if task requires AI → validate structured output → persist result and audit → return only role-appropriate response.
Guest requests use a separate allowlist-only endpoint/projection and never query or serialize internal objects for frontend filtering.

## 6. Data and service boundaries
Minimum domains:
- identity, roles, sessions, invitations, revocation and role audit;
- agents, profiles, capabilities and task-scoped tool grants;
- projects, tasks, assignments, events, handoffs;
- private chat rooms/messages/attachments;
- approval requests/decisions/versions;
- artifacts, output versions, listing/publication records;
- knowledge references and access rules;
- provider/model registry, quota state and encrypted server-side secret references;
- append-protected audit/security events;
- Guest office projection with explicit field allowlist only.

No service-role key, API key, private token, system prompt, internal chat or secret is sent to the browser. Agent is not a user role.

## 7. Session and Guest enforcement requirements
- CEO account: email identity; finite access/refresh token controls; no forced business-level account expiry; revoke selected/all sessions.
- Guest invite: CEO-generated, one-time, short-lived activation token; invite binds intended email and is consumed once.
- Guest session: server-recorded absolute expiry at activation + 5 minutes; no refresh extension; every API request validates expiry/revocation; logout/revoke invalidates subsequent calls.
- Guest account/invitation emergency revoke and account disable are available to CEO.
- Guest data response uses dedicated DTO/allowlist. No project ID, chat, prompt, internal task, client, financial, private output, internal knowledge, audit internals, settings, or credential fields.
- Guest activation remains feature-disabled until all 15 RBAC tests and required negative security tests pass and CEO separately authorizes activation.

## 8. AI provider adapter and orchestration
ADC Orchestrator → Provider Adapter interface → Provider Registry → Model Registry → provider-specific implementation.
Adapter contract must support: text generation, structured output, tool-call proposal, model capability declaration, timeout/cancellation, quota/rate-limit response, usage metadata, health state, and normalized errors.
Agent profiles and permissions remain provider-independent.
Orchestrator executes one bounded task at a time in initial release; loads only minimum approved context; uses tool allowlist; returns source/evidence, assumptions, limitations, QA state and recommendation. QA is separate from CEO approval. No autonomous external publication/handoff.

## 9. Reliability, backup and graceful degradation
- Free quota exhausted: hold affected task; notify CEO; never auto-upgrade.
- Provider unavailable/rate-limited: bounded retry, then hold.
- Database paused/unavailable: read-only cached shell if safe; no writes falsely reported as saved.
- Realtime unavailable: polling fallback.
- 3D/WebGL unsupported or performance below budget: 2D view with feature parity.
- Backup/restore not verified: block destructive migration/deletion.
- Export: encrypted server-side backup plus CEO-controlled portable export; restore drill required.
- Keep provider-independent data format and export path to reduce lock-in.

## 10. Proposed recommendation — NOT YET APPROVED
Recommended prototype evaluation:
1. Keep current PWA frontend and add API client abstraction.
2. Use Cloudflare Pages Free for static delivery only if account and terms permit without payment/billing.
3. Evaluate Supabase Free for PostgreSQL/Auth/Storage/Edge Functions, accepting project pause and manual backup risk.
4. Keep backend/provider adapters replaceable; do not couple UI or agent identity to Supabase/Gemini.
5. Use Gemini Developer API only for non-sensitive test content under Free tier; sensitive workloads remain disabled until terms/alternative are approved.
6. Build the 3D scene after core authorization and real status events exist, while retaining 2D parity.

This is a proposal. Do not create projects, connect accounts, store real data, or activate APIs until CEO selects/approves the specific services and their conditions.

## 11. CEO technical decision checklist
Each item requires an explicit selection/approval:
- PWA-first delivery; native APK deferred.
- Three.js as initial 3D engine, 2D fallback mandatory.
- Cloudflare Pages Free for static hosting.
- Supabase Free for PostgreSQL/Auth/Storage/Realtime/Edge Functions, with pause and backup limitations accepted.
- Backend API execution: Supabase Edge Functions, Cloudflare Workers, or split model.
- Gemini Developer API adapter for non-sensitive test content only; no sensitive data on Free tier.
- GitHub browser-based workflow; no paid Codespaces quota.
- No payment method, billing, paid plan, paid API, or paid fallback.
- Guest remains disabled until all RBAC tests pass and CEO explicitly activates.

## 12. Decision status
**TA V0.3 is a technical recommendation draft, not a CEO service authorization.** Implementation can proceed on provider-neutral contracts, data model drafts, tests, and frontend-safe work. Connecting a specific backend/auth/cloud/AI service remains gated until its decision is explicitly recorded.
