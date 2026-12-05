# ADC HQ — Controlled Execution Plan
**Document ID:** ADC-HQ-EXEC-PLAN-001  
**Version:** 0.3  
**Status:** ACTIVE — CEO AUTHORIZED STAGED EXECUTION  
**Date:** 5 December 2026  
**Repository:** mmorsict/adc-agent-hq  
**Working branch:** docs/ceo-authorized-controlled-execution

## 1. Authority
The CEO authorized staged execution under ADC Master Constitution V1.0 and explicitly approved RBAC V0.1 on 5 December 2026. Constitution remains supreme and unchanged. Paid services, billing, capital expenditure, secret disclosure, destructive deletion, production deployment, and production merge remain subject to applicable separate approval.

## 2. Confirmed CEO decisions
- RBAC V0.1: CEO-APPROVED.
- CEO sign-in by email.
- Guest invitation-only, CEO-approved, View Only, five-minute absolute session from activation.
- CEO has no forced business-level session expiry; technical tokens remain finite and revocable.
- Sensitive CEO actions require explicit confirmation and step-up verification.
- Gemini remains default until CEO changes it; provider adapter is mandatory.

## 3. Newly verified source availability
Exact files available in Project Sources and inspected:
- ADC-HQ-PSB-001 V0.1: ADC_AI_Agency_HQ_Product_System_Blueprint_Draft_v0.1.docx.
- ADC-HQ-PRD-001 V0.1: ADC_HQ_PRD_001_Product_Requirements_Document_v0.1.docx.

Both source files print status **DRAFT FOR CEO REVIEW**. PRD introductory wording and DEP-001 refer to PSB as approved, while PSB document control/version history says draft/pending review. This is an OPEN ISSUE, not resolved by assumption.

## 4. Work completed
- RBAC V0.1 approval record created.
- TA V0.2 draft aligned to approved RBAC and later CEO decisions.
- Traceability Matrix V0.2 created with PSB/PRD source findings and test mapping.
- Historical V0.1 files preserved.
- No application code, credentials, cloud service configuration, billing, deployment, or main-branch changes in this documentation checkpoint.

## 5. Execution gates
### Gate 0 — Source integrity
Preserve Constitution and historical versions; inspect exact sources, code, workflows, tests.

### Gate 1 — Product baseline
Reconcile PSB/PRD and source-status inconsistency; map requirements, acceptance criteria, open issues, and code.

### Gate 2 — Technical decisions
Evaluate providers, hosting, database, auth, 3D engine, privacy, free quotas, region, backup/restore, and billing conditions. Candidate services are not approved until explicit CEO decision.

### Gate 3 — Implementation
Implement reviewable increments: app foundation; server-side identity/RBAC; operational core; AI provider adapter/runtime; 3D integration; monitoring and backup.

### Gate 4 — Verification
Execute PRD AC-001..015, all RBAC AT-RBAC-01..15, regression, security negatives, backup/restore, and physical Android tests. Guest remains disabled until tests pass and CEO authorizes activation.

### Gate 5 — Release
Submit changed-file list, test evidence, risks, rollback plan. Merge and deploy only after separate explicit CEO approval.

## 6. Current checkpoint
- RBAC V0.1: CEO-APPROVED.
- PSB/PRD V0.1: SOURCE-AVAILABLE and inspected; both still labeled DRAFT FOR CEO REVIEW.
- PSB/PRD approval status: OPEN ISSUE requiring CEO clarification.
- TA V0.2: DRAFT.
- Traceability V0.2: CREATED.
- PR #11: OPEN, DRAFT, UNMERGED.
- Main branch: unchanged.
- Application code: unchanged in this checkpoint.
- Automated QA PR run #36 regression test step: successful.
- Production backend/auth/RBAC/AI runtime/3D: not verified as implemented.
- Guest production access: not authorized until required tests pass and CEO explicitly enables it.
- Production deployment: not authorized.

## 7. Next actions
1. CEO confirms PSB/PRD approval status.
2. Complete code-level traceability and executable acceptance test plan.
3. Submit technical architecture decision for CEO approval.
4. Implement in controlled increments and verify on Android.
