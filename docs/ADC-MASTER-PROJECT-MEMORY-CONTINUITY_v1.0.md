# ADC Master Project Memory & Continuity Register
**Document ID:** ADC-MEM-001 | **Version:** 1.0 | **Date:** 5 December 2026

This repository copy is a concise operational continuity index. The full continuity register is stored in the Project Library at `/AI Agent/ADC_MASTER_PROJECT_MEMORY_CONTINUITY_V1.0.md`.

## Authority and governing baseline
- ADC Master Constitution V1.0 is supreme and unchanged.
- CEO/Founder retains final authority. AG-001 coordinates but does not supersede specialist agents or CEO.
- Human-in-the-Loop and semi-manual operations are mandatory. No implicit approval or uncontrolled autonomy.
- Preserve all historical versions; never overwrite old records.
- Company naming conflict AZ Creative vs AI DIGITAL CREATIVE AGENCY remains unresolved; do not decide unilaterally.

## CEO approval state (5 December 2026)
- All uploaded source documents are CEO-approved, although some originals still print DRAFT FOR CEO REVIEW. Their original files remain unchanged; approval is recorded separately.
- PSB-001 V0.1 and PRD-001 V0.1 approval is recorded in `ADC-HQ-PSB-PRD-APPROVAL-RECORD_2026-12-05.md`.
- RBAC-001 V0.1 was separately CEO-approved; see `ADC-HQ-RBAC-001_APPROVAL-RECORD_2026-12-05.md`.
- Constitution V1.0 remains unchanged.
- TA technical vendor/service selection is not automatically approved by approval of product sources; record explicit technical decisions separately.

## Non-negotiable constraints
- Android-first, click-by-click guidance.
- Rp0 additional capital target. No paid service, billing, subscription, paid API, or payment method without separate explicit CEO approval.
- Semi-manual / HITL workflow.
- No production merge/deployment without separate explicit CEO approval.
- Guest activation only after all security/RBAC tests pass and CEO explicitly authorizes activation.
- Never expose credentials; secrets server-side only.

## Product scope
Standalone ADC AI Agency HQ outside Gemini, managing agents, projects/tasks, chat (text only), workflows, approvals, outputs, knowledge, audit, notifications, provider abstraction, and a truthful stylized 3D Virtual Office. 3D status/animation must reflect real recorded state. A 2D fallback is mandatory. Initial workforce is 12 agents and is expandable; do not claim all agents are autonomous/integrated until verified.

## RBAC baseline
CEO and Guest are the initial human roles; Agent is a system entity. CEO login by email. Guest invitation-only, CEO-approved, View Only, and five minutes from successful activation. CEO has no forced business-level session expiry, but technical tokens remain finite/revocable. Sensitive actions require explicit confirmation and step-up verification. Default deny, least privilege, server-side enforcement, resource scoping, protected audit. Guest receives only allowlisted sanitized Virtual Office/high-level workflow data; no private chat, project details, private outputs, internal knowledge, approvals, or secrets. Required controls include logout, session revoke, revoke all, account disable, emergency Guest/invite revoke.

## Agent roster
AG-001 Chief of Staff / Project Manager; AG-002 Research & Market Intelligence; AG-003 Product Strategist; AG-004 Product Creator; AG-005 Brand & Social Media Strategist; AG-006 Copywriter; AG-007 Creative Director; AG-008 Scriptwriter; AG-009 Video & Animation Producer; AG-010 Quality Assurance; AG-011 Business Analyst; AG-012 Sales & Partnership. AG-013 and AG-014 archived per CEO confirmation on 4 December 2026.

## RUN / repository checkpoint
- CEO-reported Android visual tests: 15/15 modules successful; Agent Management/reload/localStorage/layout also reported successful.
- PWA was unavailable/not tested. RUN remains CONDITIONAL PASS; these are CEO-reported, not independently reproduced.
- GitHub RUN Issue #10 remains OPEN.
- Repository: `mmorsict/adc-agent-hq`; main baseline observed at `ddb10758935aec14e084a8d1e2911c5df14bfcea`.
- PR #11: https://github.com/mmorsict/adc-agent-hq/pull/11 — OPEN, DRAFT, UNMERGED; branch `docs/ceo-authorized-controlled-execution`.
- Main unchanged. No backend/auth/RBAC production implementation, cloud configuration, billing, deployment, or Guest activation in the documentation checkpoint.
- Existing application was a frontend/PWA foundation with local browser data; backend/database, real authentication/server RBAC, live AI runtime, and integrated 3D were not verified as implemented.

## Next actions
1. Update traceability and execution plan to record PSB/PRD approval.
2. Map PSB/PRD requirements, PRD AC-001..015, and RBAC AT-RBAC-01..15 to code, endpoints, DB policies, and executable tests.
3. Finalize technical architecture/vendor decision after checking current free quotas, privacy, region, backup, and billing conditions; obtain explicit approval for specific services.
4. Implement secure backend foundation and CEO authentication, then server-side RBAC/session lifecycle/audit, operational core, provider adapter/orchestrator, 3D Virtual Office, backup/monitoring.
5. Run positive and negative tests, all RBAC and PRD acceptance tests, regression, and physical Android verification.
6. Keep Guest disabled until all gates pass and CEO explicitly enables it.
7. Merge/deploy only after separate explicit CEO approval.

## Status discipline
CEO-APPROVED, VERIFIED, CEO-REPORTED, DRAFT, IMPLEMENTED, TESTED, DEPLOYED, PENDING, UNVERIFIED, BLOCKED are distinct states. Never promote status without evidence.
