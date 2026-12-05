# ADC HQ — Controlled Execution Plan
**Document ID:** ADC-HQ-EXEC-PLAN-001 | **Version:** 0.5  
**Status:** ACTIVE — CEO-AUTHORIZED STAGED EXECUTION  
**Date:** 5 December 2026

## Authority
PSB-001 V0.1, PRD-001 V0.1 and RBAC-001 V0.1 are CEO-approved. Constitution V1.0 remains supreme and unchanged. CEO has authorized staged GitHub/document/code/test work aligned with requirements. Paid services, billing, capital expenditure, secret disclosure, production merge/deployment and Guest activation remain subject to their explicit gates.

## Verified baseline
Main SHA inspected: `ddb10758935aec14e084a8d1e2911c5df14bfcea`. Current code is a frontend/localStorage foundation. Existing 10 Node tests cover local prototype behavior only. Backend/database/auth/server-RBAC/chat/AI runtime/task orchestration/secure audit/file persistence/3D are not implemented in the inspected baseline. Traceability V0.3 maps PRD AC-001..015 and RBAC AT-RBAC-01..15.

## Work completed
- CEO approval records for PSB/PRD and RBAC.
- Master Project Memory V1.0 and V1.1 in Project Library; V1.0/V1.1 in GitHub docs.
- Traceability Matrix V0.3, based on inspected source and code.
- Execution Plan V0.4/V0.5.
- Technical Architecture V0.3 with current official service evidence and a decision checklist.
- PR #11 body corrected and current scope/risks documented.
- Original Constitution, PSB, PRD, RBAC and TA V0.1 files preserved.

## Current official technical evidence (5 Dec 2026)
- Supabase Free: $0, 2 active projects, 500 MB DB, 5 GB egress, 1 GB storage, 50k MAU, 2M Realtime messages, 500k Edge Function invocations; no automatic backups/PITR; 1-day log retention; Free projects pause after one week of low activity. Edge Functions Free: 150-second wall-clock, 2-second CPU, 256 MB memory.
- Cloudflare Pages Free: 500 builds/month, one concurrent build, up to 20,000 files/site, 25 MiB per asset. Pages Functions consume Workers quotas.
- Cloudflare Workers Free: 100,000 requests/day, 10 ms CPU/request, 128 MB memory, 50 subrequests/request.
- Gemini Developer API Free tier: limited models and free tokens, but submitted content may be used to improve Google products. Paid tier states content is not used for that purpose. Gemini AI Plus does not grant API credits.
- Sources and implementation implications are in TA-001 V0.3. Limits and policies may change and must be checked again before connecting services.

## Architecture decision boundary
- Vendor-neutral contracts, schemas, security policies, tests and frontend API abstractions may proceed.
- Service-specific integration, account/project creation, credentials, real data, billing or paid API use require a separate CEO technical decision.
- Current recommendation is Cloudflare Pages for static delivery + evaluation of Supabase Free for relational backend/auth/storage, with manual backup and pause risk accepted only if CEO approves. Gemini Free only for non-sensitive test content until privacy terms are reviewed/accepted.
- TA V0.3 is not a service authorization.

## Next implementation tasks
1. Build provider-neutral API contracts, canonical data model, server authorization policy contract, event/audit schema, and Guest allowlist DTO.
2. Convert AC-001..015 and AT-RBAC-01..15 into executable test definitions and negative security scenarios.
3. After specific service decision, implement backend identity, CEO email auth, Guest invitation/session expiry/revocation, default-deny RBAC and audit.
4. Implement operational data/workflows and output storage.
5. Implement provider adapter/orchestrator and controlled one-agent workflow.
6. Implement Three.js Virtual Office with truthful event binding and full 2D fallback.
7. Implement backup/restore, monitoring, rate limits and recovery; complete Android/PWA evidence.

## Hard completion gates
- All PSB/PRD requirements mapped and implemented or explicitly dispositioned by CEO.
- AC-001..015 and AT-RBAC-01..15 pass with reproducible evidence.
- Guest negative tests, IDOR, privilege escalation, stale session, attachment and credential exposure checks pass. Guest still requires explicit CEO activation.
- Android RUN evidence complete; PWA installability status recorded honestly.
- Backup/restore drill, audit integrity, quota failure behavior, 3D truthfulness/performance and 2D fallback pass.
- CEO separately approves production merge and deployment.

## Current status
Documentation/source reconciliation: IMPLEMENTED in working branch.  
Current prototype regression CI: run #47 SUCCESS (existing 10 local tests only).  
Newer CI after V0.5: PENDING at time of record.  
Backend/auth/RBAC/AI/3D production implementation: NOT STARTED in this checkpoint.  
Main: unchanged. PR #11: OPEN / DRAFT / UNMERGED.  
Guest: DISABLED. Production deployment: NOT AUTHORIZED.

## Status rules
CEO-APPROVED, VERIFIED, CEO-REPORTED, IMPLEMENTED, TESTED, DEPLOYED, DRAFT, PENDING, UNVERIFIED, BLOCKED remain distinct. No status promotion without evidence.
