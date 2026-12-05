# ADC MASTER PROJECT MEMORY & CONTINUITY V1.2
**Date:** 5 December 2026  
**Library copy:** `/AI Agent/ADC_MASTER_PROJECT_MEMORY_CONTINUITY_V1.2.md`

This version preserves the full project continuity record and updates the latest execution checkpoint. V1.0 and V1.1 remain preserved.

## Governance and CEO authority
ADC Master Constitution V1.0 remains supreme and unchanged. CEO/Founder is final authority. AG-001 coordinates but does not supersede specialists or CEO. Semi-manual/HITL is mandatory. No agent self-approval or bypass. Preserve historical versions. AZ Creative vs AI DIGITAL CREATIVE AGENCY identity conflict remains unresolved.

## CEO-approved sources and decisions
CEO confirmed all uploaded source documents approved, including PSB-001 V0.1 and PRD-001 V0.1, despite historical printed DRAFT labels. Their originals remain unchanged; approval is recorded separately. RBAC-001 V0.1 separately CEO-approved. Approval of product sources does not automatically approve technical vendors/services. Constitution V1.0 unchanged.

## Constraints
Android-first; Rp0 additional capital; no paid service/API/subscription/payment method/billing without separate explicit approval; no credentials in frontend/repository; no production merge/deployment without separate explicit approval; Guest disabled until all security tests pass and CEO separately enables.

## Product scope
Standalone ADC AI Agency HQ outside Gemini: agent workforce, projects/tasks, text chat, workflow/handoff, approvals, output library/versioning, knowledge, audit, notifications, provider abstraction, quota/error controls, backup/recovery and stylized 3D Virtual Office. 3D state reflects real recorded events; 2D fallback mandatory. Initial 12 agents; no autonomous integration claims until tested.

## Agents
AG-001 Chief of Staff / Project Manager; AG-002 Research & Market Intelligence; AG-003 Product Strategist; AG-004 Product Creator; AG-005 Brand & Social Media Strategist; AG-006 Copywriter; AG-007 Creative Director; AG-008 Scriptwriter; AG-009 Video & Animation Producer; AG-010 Quality Assurance; AG-011 Business Analyst; AG-012 Sales & Partnership. AG-013/014 archived per CEO confirmation 4 Dec 2026.

## RBAC
CEO email login. Guest invitation-only, CEO-approved, View Only, five minutes from successful activation. CEO has no forced business-level expiry, but technical tokens finite/revocable. Sensitive actions require confirmation and step-up. Guest receives only explicit server-generated allowlisted sanitized Virtual Office/high-level status; no private chat, project detail, internal knowledge, private output, approval, internal audit, settings, secrets or confidential data. Default deny, least privilege, server-side enforcement, scoped agent tools, protected audit. Required controls include logout, selected/all session revoke, account disable, emergency Guest/invite revoke.

## Code and test baseline
Main SHA inspected: `ddb10758935aec14e084a8d1e2911c5df14bfcea`. Current code is frontend/localStorage PWA foundation with responsive navigation and local prototype modules. Virtual Office is static 2D preview. Backend/database/auth/server RBAC/chat/AI runtime/orchestration/secure audit/persistent files/3D not implemented in inspected main baseline. Existing Node test file contains 10 local prototype regression tests only.

## RUN status
CEO-reported Android visual checks 15/15 modules successful; Agent Management/reload/localStorage/layout also reported successful. PWA unavailable/not tested. RUN remains CONDITIONAL PASS. Issue #10 OPEN pending reproducible physical evidence.

## Current GitHub checkpoint
Repo `mmorsict/adc-agent-hq`; working branch `docs/ceo-authorized-controlled-execution`; PR #11 OPEN, DRAFT, UNMERGED: https://github.com/mmorsict/adc-agent-hq/pull/11. Main unchanged.
Branch includes CEO approval records, memory V1.0/V1.1/V1.2, traceability V0.3, execution plan V0.5, TA V0.3. Latest head at this checkpoint: `909dbf22bc46993e1f63c599586d4488163ba383`. PR had 14 changed files before this memory addition.
CI run #47 succeeded; runs #48 and #49 succeeded for existing local regression suite. Runs #50/#51/#52 were in progress at last check. These do not represent PRD/RBAC/backend/Android/3D acceptance.
No app/backend/service integration, account/project setup, credentials, billing, production deployment or Guest activation in this checkpoint.

## Technical decision findings
Official docs checked 5 Dec 2026:
- Supabase Free: $0, 2 active projects, 500 MB DB, 5 GB egress, 1 GB storage, 50k MAU, 2M Realtime messages, 500k Edge Function invocations; no automatic backups/PITR; 1-day logs; pauses after a week of inactivity. Edge Functions Free: 150s wall clock, 2s CPU, 256MB.
- Cloudflare Pages Free: 500 builds/month, one concurrent build, up to 20,000 files/site, 25 MiB per asset; Pages Functions count against Workers quota.
- Cloudflare Workers Free: 100k requests/day, 10ms CPU/request, 128MB memory, 50 subrequests/request.
- Gemini Developer API Free: limited models and free tokens; submitted content may be used to improve Google products. Paid tier states content not used for that purpose. Gemini AI Plus does not grant API credits.
Sources/implications are recorded in TA-001 V0.3. Reverify before connecting any service. No service is approved by this research.

## Next actions
1. Check latest CI runs and PR file list.
2. Build provider-neutral API contracts, canonical schema, Guest allowlist DTO, audit/event schema and executable AC/RBAC tests.
3. Obtain explicit technical service decision after reviewing current quota/privacy/region/backup/inactivity/runtime/billing.
4. Implement backend identity, server RBAC/session lifecycle/audit; operational core; AI adapter/orchestrator; 3D Virtual Office; backup/monitoring.
5. Complete Android physical QA and PWA evidence; keep Issue #10 open until done.
6. Guest remains disabled until all RBAC/security tests pass and CEO explicitly enables.
7. Merge/deploy only after separate explicit CEO approval.

## Status discipline
CEO-APPROVED, VERIFIED, CEO-REPORTED, IMPLEMENTED, TESTED, DEPLOYED, DRAFT, PENDING, UNVERIFIED and BLOCKED are distinct. No status promotion without evidence.
