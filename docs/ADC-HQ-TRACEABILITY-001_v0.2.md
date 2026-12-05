# ADC HQ — Requirements Traceability Matrix
**Document ID:** ADC-HQ-TRACEABILITY-001  
**Version:** 0.2  
**Status:** SOURCE-RECONCILED BASELINE — APPROVAL STATUS OPEN  
**Date:** 5 December 2026  
**Authority:** ADC Master Constitution V1.0

## 1. Status definitions
- SOURCE-AVAILABLE: exact source file exists in Project Sources and was inspected.
- DRAFT FOR CEO REVIEW: source document's own status; not treated as approved unless CEO explicitly confirms.
- CEO-APPROVED: explicit CEO decision recorded.
- VERIFIED: directly inspected evidence.
- IMPLEMENTED: code exists; does not imply tested.
- TESTED: named test executed with evidence.
- PENDING / UNVERIFIED / BLOCKED: work not yet completed or dependent on unresolved evidence.

## 2. Source register
| Source | Availability | Document status / decision | Notes |
|---|---|---|---|
| ADC Master Constitution V1.0 | Available | Governing authority | No amendment |
| ADC Master Project Recall V2.1 | Available | Continuity baseline | Does not supersede Constitution |
| ADC-HQ-PSB-001 V0.1 | Available; inspected | DRAFT FOR CEO REVIEW (as printed) | ADC_AI_Agency_HQ_Product_System_Blueprint_Draft_v0.1.docx |
| ADC-HQ-PRD-001 V0.1 | Available; inspected | DRAFT FOR CEO REVIEW (as printed) | ADC_HQ_PRD_001_Product_Requirements_Document_v0.1.docx |
| ADC-HQ-RBAC-001 V0.1 | Available; inspected | CEO-APPROVED on 5 Dec 2026 | V0.1 unchanged; approval record separate |
| ADC-HQ-TA-001 V0.1 | Available | DRAFT | Preserved unchanged |
| ADC-HQ-TA-001 V0.2 | Working branch | DRAFT | Reconciliation draft |
| Repository main | Inspected snapshot | ddb10758935aec14e084a8d1e2911c5df14bfcea | Frontend/PWA foundation |
| Android RUN Issue #10 | Open | CEO-REPORTED | Physical-device evidence not independently reproduced |

## 3. Source-level findings
### 3.1 PSB-001 V0.1
- Standalone Android-accessible ADC AI Agency HQ outside Gemini; central operations for AI workforce, business processes, communication, approvals, outputs, data, and stylized 3D office.
- 3D office must represent real operational state; animations must not fabricate work.
- Provider-agnostic, modular, server-authoritative, auditable, resilient, mobile-first, zero-capital-aware architecture.
- Initial 12 agents are expandable through CEO-approved configuration.
- Communication is text/chat only.
- Guest sees only sanitized office/workflow; no internal chat or approvals.
- Orchestrator cannot turn recommendations into decisions, auto-approve, or bypass Module 01.
- 2D fallback required for low-performance devices.
- MVP recommends CEO/Guest separation, agent registry, text chat, project/task/approval, output library, real backend/database state, one 3D room proof-of-integration, and one controlled multi-agent workflow.
- Source status is DRAFT FOR CEO REVIEW; includes OI-001..OI-003.

### 3.2 PRD-001 V0.1
- Standalone Android-accessible app; PRD does not select final vendor, framework, database, hosting, or AI model.
- Scope includes CEO/Guest, chat-only, agent/project/task/workflow/approval/output/audit, replaceable AI provider, and operational/security/backup/monitoring features.
- Excludes voice, Guest instructions/chat/internal or sensitive access, agent decisions reserved to CEO, unauthorized auto-approval/handoff, permanent single-provider lock-in, and unapproved paid infrastructure.
- Functional requirements include authentication and role enforcement; agent registry/configuration; chat/history; project/task; workflow/handoff; approval/audit; output categories; truthful 3D state and 2D fallback; sanitized Guest office; evidence-based BI; provider settings and secret protection; logs/notifications/backup; provider abstraction, quota/error handling, memory governance, and tool permissions.
- NFR-001..010 cover mobile-first, responsive UI, performance, security, reliability, traceability, maintainability, portability, cost control, accessibility.
- AC-001..015 cover CEO/Guest authentication and isolation, registry, chat, workflow, approval, handoff, output, 3D truthfulness, 2D fallback, provider error, secret scan, audit.
- Releases R0–R5: product validation; secure foundation; operational core; 3D; AI workforce; hardening/release.
- DEP-001..007 include PSB approval, Constitution/agent profiles, identity conflict, AG-001 approval status, technical choices, Guest projection, Guest invitation.
- Source status is DRAFT FOR CEO REVIEW.

## 4. Open source-status inconsistency
PRD introductory text says it derives from a Blueprint “yang telah disetujui” and DEP-001 says PSB-001 V0.1 is approved. However, PSB document control/version history labels V0.1 DRAFT FOR CEO REVIEW / awaiting CEO review. PRD itself is also DRAFT FOR CEO REVIEW.
**Treatment:** Do not silently promote either source to approved. Use both as available working requirements sources while preserving their printed status; ask CEO to clarify formal approval. Flag conflicts and avoid dependent irreversible changes.

## 5. Governance traceability
| Requirement | Source | Specification | Implementation / evidence | Status |
|---|---|---|---|---|
| CEO authority and Constitution-first governance | Constitution V1.0; PSB §2, §6; PRD §6 | RBAC V0.1 approved | Server enforcement and workflow mapping pending | PENDING |
| Human-in-the-Loop; no auto-approval | Constitution Module 01; PSB §6; PRD FR-WF-001..003 | RBAC V0.1 / TA V0.2 | Approval/handoff tests pending | PENDING |
| Android-first and 2D fallback | PSB §8, §11, §13; PRD NFR-001..003, FR-3D-004 | TA V0.2 | Physical Android QA pending | CEO-REPORTED baseline; verification pending |
| Zero capital; no unapproved paid service | PSB §13; PRD §2, NFR-009 | TA V0.2 | Billing/config review required | CEO-APPROVED constraint |
| 3D state reflects actual operations | PSB §7–8; PRD FR-3D-003, AC-011 | TA V0.2 | Real event/state binding not verified | PENDING |
| Provider portability | PSB §11; PRD FR-AI-001, NFR-008 | TA V0.2 adapter | Adapter not implemented | PENDING |
| Expandable workforce | PSB §6; PRD FR-AG-004 | Agent registry | Existing frontend only | PENDING |
| Company identity remains open | PSB OI-001; PRD DEP-003 | No final identity hardcode | Branding scan pending | OPEN ISSUE |

## 6. RBAC traceability
| Requirement | Source | Spec / test | Implementation | Status |
|---|---|---|---|---|
| CEO and Guest roles; Guest read-only | PSB §4; PRD persona/FR-AUTH-003/FR-CHAT-004; RBAC V0.1 | AT-RBAC-01..15; PRD AC-001..004 | Server-side enforcement pending | PENDING |
| Guest sanitized office only | PSB §4, §8; PRD FR-3D-005 | Guest allowlist | Dedicated endpoint pending | PENDING |
| No Guest chat, private docs, approval | PSB §9; PRD §2, FR-CHAT-004 | Direct API negative tests | Pending | PENDING |
| Default deny / least privilege | PSB §4; PRD FR-AUTH-002..003, NFR-004 | Role/permission matrix | Backend policy pending | PENDING |
| Agent cannot approve CEO decisions | PSB §6; PRD FR-WF-003, AC-003/008 | Approval integrity | Pending | PENDING |
| Approval/handoff audit | PSB §9; PRD FR-APR-001..002, FR-WF-002, AC-008..009 | Versioned decision record | Pending | PENDING |
| Agent tool permissions per task | PRD FR-AI-004; RBAC V0.1 | Tool allowlist tests | Pending | PENDING |
| Secret protection | PSB §10; PRD FR-SET-002, AC-014 | Secret scan | Pending | PENDING |
| CEO email; Guest invite/5 min; CEO no forced expiry | Later CEO decisions | Approval record 5 Dec 2026 | Session/invite backend pending | CEO-APPROVED; implementation pending |

## 7. Acceptance test mapping
| PRD test | Requirement | Status |
|---|---|---|
| AC-001 | CEO authentication | PENDING |
| AC-002 | Guest authentication and restricted role | PENDING |
| AC-003 | Guest direct endpoint isolation | PENDING |
| AC-004 | Guest sanitized office view | PENDING |
| AC-005 | 12-agent registry and correct identity/status | PENDING |
| AC-006 | CEO-agent text chat and persisted history | PENDING |
| AC-007 | Project/task lifecycle and output | PENDING |
| AC-008 | CEO approval gate | PENDING |
| AC-009 | Complete handoff record | PENDING |
| AC-010 | Output categories and history | PENDING |
| AC-011 | 3D state truthfulness | PENDING |
| AC-012 | 2D fallback | PENDING |
| AC-013 | Provider error/quota behavior | PENDING |
| AC-014 | Secret scan | PENDING |
| AC-015 | Audit log coverage | PENDING |

## 8. Current blockers / decisions
1. CEO clarification required on PSB/PRD formal approval because both files still say DRAFT FOR CEO REVIEW and PRD has conflicting PSB approval wording.
2. Technical stack/vendor selection pending explicit CEO approval.
3. Guest access disabled until all RBAC and PRD security tests pass and CEO explicitly authorizes activation.
4. Production deployment pending separate explicit CEO approval.
5. Physical Android QA remains CEO-reported, not independently reproduced.

## 9. Next actions
1. Record CEO decision on PSB/PRD approval status without editing source files.
2. Complete requirements-to-code mapping.
3. Convert acceptance tests into executable tests and endpoint contracts.
4. Finalize architecture after vendor/free-tier/privacy review and CEO approval.
5. Implement in small, reviewable increments; verify on Android.
