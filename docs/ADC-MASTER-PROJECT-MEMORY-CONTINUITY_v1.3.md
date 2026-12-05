# ADC MASTER PROJECT MEMORY & CONTINUITY V1.3
**Date:** 5 December 2026  
**Library continuity baseline:** V1.2 in /AI Agent/ADC_MASTER_PROJECT_MEMORY_CONTINUITY_V1.2.md  
**Preservation:** V1.0–V1.2 remain unchanged.

## Authority and approved baseline
ADC Master Constitution V1.0 remains supreme and unchanged. CEO/Founder final authority. Semi-manual/HITL mandatory. PSB-001 V0.1, PRD-001 V0.1 and RBAC-001 V0.1 are CEO-approved. Originals preserved. Company naming conflict AZ Creative vs AI DIGITAL CREATIVE AGENCY remains unresolved.

## Operating constraints
Android-first; Rp0 additional capital; no paid service/API/subscription/payment method/billing without separate explicit approval; no secrets in frontend/repository; no production merge/deployment without separate explicit approval; Guest remains disabled until all required tests pass and CEO separately authorizes activation.

## Product scope
Standalone ADC AI Agency HQ outside Gemini: agent workforce, projects/tasks, text chat, workflow/handoff, approvals, output library/versioning, knowledge, audit, notifications, provider abstraction, quota/error controls, backup/recovery and stylized 3D Virtual Office. 3D state must reflect actual operations; 2D fallback mandatory. Initial 12 agents; no autonomy claims without evidence.

## RBAC
CEO email login. Guest invitation-only, CEO-approved, View Only, five minutes from successful activation. CEO no forced business-level expiry; technical tokens finite/revocable. Guest gets only server-generated allowlisted sanitized office projection. Default deny, least privilege, server-side enforcement, task-scoped agent tools, protected audit, sensitive action confirmation/step-up. Guest activation separately gated by all 15 RBAC tests and CEO authorization.

## Verified main code baseline
Inspected main SHA: ddb10758935aec14e084a8d1e2911c5df14bfcea. Frontend/localStorage prototype with 15 routes, local agent registry and local records. Virtual Office is static 2D preview. Backend/database/auth/server RBAC/chat/AI runtime/orchestration/protected audit/persistent file storage/3D not implemented in inspected baseline. Existing 10 Node tests cover local prototype only.

## RUN status
CEO-reported Android visual check 15/15 modules successful; Agent Management/reload/localStorage/layout reported successful. PWA unavailable/not tested. RUN CONDITIONAL PASS; Issue #10 OPEN.

## GitHub checkpoint
Repo mmorsict/adc-agent-hq; branch docs/ceo-authorized-controlled-execution. PR #11 OPEN, DRAFT, UNMERGED; main unchanged. Latest inspected head: 9cecc218175ec182c106eca32f4d518eb7bdf9a6; 18 changed files. Documents include approval records, traceability V0.4, TA V0.3, API Contract V0.1, Security Test Plan V0.1, Execution Plan V0.5 and memory V1.0–V1.3.
GitHub Actions runs #54–#59 completed SUCCESS for existing Node prototype regression workflow. Runs #60 and #61 were IN_PROGRESS at last check for the latest branch head. Do not call them passed until final status. CI is not product/RBAC/security/Android/3D acceptance.
No application/backend code, service account/project, credentials, billing, deployment or Guest activation in this docs/spec checkpoint.

## New technical artifacts
- TA-001 V0.3: evidence-based service candidate comparison; vendor choice remains separate CEO decision.
- API-CONTRACT-001 V0.1: provider-neutral endpoints, response rules, session/Guest policy, data invariants, task and approval state machines.
- SECURITY-TEST-PLAN-001 V0.1: exact AT-RBAC-01..15 scenarios from approved RBAC source plus negative security scenarios.
- TRACEABILITY-001 V0.4: corrects exact AT-RBAC test mappings and maps AC-001..015 to inspected code baseline.

## Official service evidence reviewed 5 Dec 2026
Supabase Free has 500MB DB, 5GB egress, 1GB storage, 50k MAU, 2M Realtime messages, 500k Edge Function invocations; no automatic backup/PITR; pauses after one week low activity; Edge Functions Free 150s wall clock / 2s CPU. Cloudflare Pages Free 500 builds/month and 20k files/site; Workers Free 100k requests/day, 10ms CPU, 128MB memory, 50 subrequests. Gemini Developer API Free tier may use submitted content to improve Google products; Gemini AI Plus is not API credit. Official sources and caveats are in TA-001 V0.3.
No service is selected or authorized yet. No account/project creation, billing, secrets or real data until explicit technical decision.

## Next actions
1. Check latest CI runs #60/#61 and current PR head.
2. Obtain CEO decision for specific backend/auth/database/hosting selection after TA evidence review. Recommended prototype evaluation: Cloudflare Pages Free static host + Supabase Free relational backend/auth/storage, accepting pause/manual backup limitations; Gemini Free adapter for synthetic/non-sensitive test data only.
3. Before service connection, implement provider-neutral schema, API validation, audit/Guest DTO, and executable tests.
4. After service decision, implement backend identity/RBAC/session revocation/audit; then core operations, AI adapter/orchestrator, 3D office, backup/monitoring.
5. Complete Android physical QA and PWA evidence; keep Issue #10 open until done.
6. Guest disabled until AT-RBAC-01..15 and negative security tests pass and CEO separately enables.
7. Merge/deploy only after separate explicit CEO approval.

## Status discipline
CEO-APPROVED, VERIFIED, CEO-REPORTED, IMPLEMENTED, TESTED, DEPLOYED, DRAFT, PENDING, UNVERIFIED and BLOCKED are distinct.
