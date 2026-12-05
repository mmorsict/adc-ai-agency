# ADC-HQ-AO-001 — Autonomous Multi-Agent Orchestration Specification

- Document ID: ADC-HQ-AO-001
- Version: 0.1
- Project: AI DIGITAL CREATIVE AGENCY (ADC)
- Status: DRAFT — TECHNICAL FEASIBILITY BLOCKED / CEO REVIEW REQUIRED
- Created: 4 December 2026
- Owner: Founder / CEO
- Parent governance: ADC Master Constitution V1.0
- Related baseline: ADC-HQ-TA-001 v0.1 (preserved; not overwritten), ADC-HQ-DAM-001 v1.1
- Repository baseline: ddb10758935aec14e084a8d1e2911c5df14bfcea
- Branch: design/autonomous-multi-agent-orchestration-v0.1

## 1. Purpose

Define the target operating model in which the CEO gives one top-level instruction and ADC's agents autonomously plan, execute, hand off, review, revise, and report in sequence or controlled parallel branches. The CEO remains the highest authority. This document is a new design draft and does not amend the Constitution or prove implementation.

## 2. CEO direction captured

1. One CEO instruction should initiate the workflow.
2. AG-001 is the operational coordinator, not the CEO and not an authority above specialist agents.
3. AG-001 decomposes the instruction into tasks and routes them to agents based on approved job descriptions, profiles, permissions, dependencies, and task scope.
4. Specialist agents execute without requiring the CEO to manually trigger every handoff.
5. Agents return structured outputs and evidence; downstream agents receive only approved, relevant context.
6. QA/revision loops may run automatically within configured limits.
7. CEO approval remains mandatory for constitutional reserved actions: spending, final pricing, official publication, client offers, contracts, product release, identity/policy/structure changes, sensitive data authorization, and other explicitly reserved decisions.
8. The CEO may pause, cancel, reassign, or override any workflow.
9. Zero Additional Capital remains binding. No paid plan, billing, credits, API usage, or subscription may be enabled without separate explicit CEO approval.

## 3. Target workflow

CEO instruction
→ authenticated authorization and task record
→ AG-001 planning and task decomposition
→ dependency graph and agent selection
→ specialist execution
→ structured result and evidence record
→ automatic handoff to the next eligible agent
→ QA / specialist review
→ bounded revision loop when required
→ consolidated AG-001 report
→ CEO review and reserved approval gates
→ completion or explicitly authorized external action.

The orchestrator must not force every task through all 12 agents. It selects only relevant agents according to the task plan and approved responsibilities. Independent tasks may run in controlled parallel; dependent tasks wait for prerequisite completion.

## 4. Agent execution contract

Every agent execution must receive:
- Agent ID and profile version.
- Permanent system prompt version.
- Task ID, objective, acceptance criteria, priority, and deadline.
- Minimum necessary context and approved references.
- Allowed tools and data scope.
- Upstream outputs with provenance.
- Retry and time limits.

Every agent must return:
- Agent ID and execution ID.
- Task ID and status.
- Result / artifact reference.
- Sources and evidence where applicable.
- Assumptions, limitations, and unresolved questions.
- Quality self-check (not a substitute for AG-010 or CEO approval).
- Recommended next agent / next action.
- Any approval gate or blocker.

## 5. Orchestrator responsibilities and limits

The orchestrator may create internal tasks, assign eligible agents, pass scoped context, track dependencies, retry eligible failures, request revisions, and produce status reports.

The orchestrator may not:
- Override the CEO or Constitution.
- approve spending, final prices, contracts, publication, product release, or other reserved decisions.
- grant itself or an agent broader permissions.
- activate an agent whose readiness requirements are unmet.
- invent completed work, test results, sources, or business data.
- bypass provider, platform, security, or data-use terms.
- execute destructive actions without explicit authorization.

AG-001 coordinates the system operationally. It does not gain absolute authority over specialist agents or the CEO.

## 6. Workflow state model

Recommended workflow states:
- CREATED
- PLANNING
- READY
- QUEUED
- RUNNING
- WAITING_DEPENDENCY
- HANDOFF_READY
- REVIEW
- REVISION_REQUIRED
- BLOCKED
- WAITING_CEO_APPROVAL
- PAUSED
- CANCELLED
- COMPLETED
- FAILED

Task state, agent lifecycle state, agent runtime state, and approval state must remain separate fields.

## 7. Reliability and safety controls

- Durable task queue and persisted execution events; no browser-only queue for production.
- Idempotency key per task execution and handoff.
- Bounded retries with exponential backoff; no infinite loops.
- Maximum revision count and execution/time/token budgets per task.
- Circuit breaker and global pause when provider limits/errors are reached.
- Explicit dependency graph; detect cycles before execution.
- Tool allowlist per agent and per task.
- Least-privilege data scope; agents do not receive unrestricted database access.
- Prompt-injection and untrusted-input handling for documents and web content.
- Immutable audit events for assignment, execution, handoff, revision, approvals, and failures.
- No fake live/working statuses; status must derive from persisted execution events.
- No auto-upgrade, paid fallback, purchased AI credits, or billing activation.
- On quota exhaustion or provider outage: pause safely, preserve queue, notify CEO, and resume only when a permitted route is available.

## 8. AI provider direction and feasibility blocker

CEO direction: Gemini Plus / Google AI subscription is the intended primary AI service for ADC agents.

Important technical distinction:
- Google AI subscription plans provide benefits and usage limits inside Gemini Apps. Those plan benefits are not the same thing as a server-side developer API credential or API quota.
- Gemini Developer API has a separate pricing, quota, model, and data-use regime. A free API tier is not proof that a Gemini Plus subscription is being used as ADC's provider.
- Therefore this specification must not silently substitute Gemini Developer API for Gemini Plus.
- No supported server-side integration method connecting ADC's orchestrator to the CEO's consumer Gemini Plus entitlement has yet been verified.
- Browser automation, session-cookie reuse, scraping, reverse engineering, or credential sharing are not accepted as a workaround.
- Google AI subscription features such as Gemini Tasks/agentic features have region, language, account, and availability limits; they are not yet verified as an embeddable ADC backend interface for an Indonesia-based ADC deployment.

Result: target orchestration design is valid as a system requirement, but end-to-end autonomous execution using Gemini Plus is TECHNICAL FEASIBILITY BLOCKED pending a supported integration path. Do not claim the provider integration is implemented or operational.

## 9. Provider adapter boundary

The backend should retain a provider-neutral interface so agent profiles and orchestration logic do not depend on one vendor's request format. The adapter boundary is a design requirement only; it is not permission to switch the selected provider.

The Gemini Plus adapter remains NOT DESIGNED / NOT IMPLEMENTED until a supported interface is identified and its terms, region, quotas, privacy, and zero-cost status are verified. Any alternative provider or API requires a separate CEO decision. The system must fail closed if no approved provider route is available.

## 10. Proposed architecture components

1. CEO command intake and authorization.
2. Durable task and dependency store.
3. AG-001 planning / orchestration service.
4. Agent registry and readiness/permission resolver.
5. Provider adapter (currently blocked for Gemini Plus integration).
6. Tool gateway with per-agent allowlists.
7. Artifact and knowledge references.
8. QA and bounded revision controller.
9. Approval gate service.
10. Immutable activity / audit event store.
11. Android-first monitoring and control interface.

All privileged decisions and provider calls must be server-side. Frontend code must not contain provider secrets.

## 11. Zero-cost constraints and operational reality

A zero-cost architecture can be designed to avoid paid infrastructure, but it cannot promise unlimited autonomous work. Free services impose quotas, concurrency limits, storage limits, inactivity pauses, and changing terms. The orchestrator must enforce hard usage limits and pause instead of incurring charges.

The existing Gemini Plus subscription is treated as an already-existing user resource, not as an API budget or authorization to purchase credits. Any AI credits or metered usage that could incur additional charges must remain disabled.

## 12. Implementation gates

- G0 — Architecture and provider feasibility: identify an officially supported Gemini Plus integration or formally report no supported route. Verify region/account eligibility and terms. No coding against unsupported interfaces.
- G1 — Data and security foundation: persistent backend, CEO authentication, server-side RBAC, task schema, audit schema, secret handling.
- G2 — Single-agent runtime: one controlled agent task with persisted input/output and evidence.
- G3 — Sequential handoff: two agents complete a dependent workflow with traceable events.
- G4 — QA and bounded revision: QA requests a revision; agent revises within limits; no infinite loops.
- G5 — Multi-agent workflow: relevant agents execute one CEO instruction with dependency-aware routing.
- G6 — CEO approval gates: reserved actions pause and require explicit CEO decision.
- G7 — Android physical-device QA, security tests, quota exhaustion and recovery tests.

No gate is passed without evidence. Deployment is separate from implementation and testing.

## 13. Acceptance criteria

1. One CEO instruction creates one traceable workflow.
2. AG-001 plans and routes tasks without requiring manual CEO handoff at every stage.
3. Only eligible agents with complete profiles, prompts, permissions, CEO acceptance, and explicit activation receive tasks.
4. Agent execution is persisted and attributable.
5. Handoffs preserve task IDs, artifact references, versions, and provenance.
6. Dependencies are respected; independent tasks may run only within configured concurrency limits.
7. QA/revision loops stop at configured limits and escalate unresolved failures.
8. CEO-reserved actions cannot proceed without explicit approval.
9. CEO can pause/cancel/reassign and inspect every execution.
10. Provider quota exhaustion never triggers paid usage or an unapproved provider.
11. Guest cannot access internal tasks, prompts, chat, finance, client data, or audit records.
12. No agent is represented as working unless a real execution record exists.
13. End-to-end workflow passes automated and Android tests before deployment is declared verified.

## 14. Current status

| Item | Status |
|---|---|
| CEO autonomous-agent direction | CONFIRMED IN PROJECT CONVERSATION |
| Target workflow design | DRAFTED |
| Gemini Plus supported backend integration | BLOCKED / UNVERIFIED |
| Persistent task queue | NOT IMPLEMENTED |
| Orchestrator service | NOT IMPLEMENTED |
| Agent runtime | NOT IMPLEMENTED |
| Automatic handoff | NOT IMPLEMENTED |
| QA/revision controller | NOT IMPLEMENTED |
| CEO approval gate integration | NOT IMPLEMENTED |
| Security/RBAC enforcement | NOT VERIFIED |
| Automated tests for orchestration | NOT IMPLEMENTED |
| Deployment | NOT STARTED |

## 15. Relationship to existing documents

This document does not overwrite ADC Master Constitution V1.0, ADC-HQ-TA-001 v0.1, ADC-HQ-RBAC-001 v0.1, ADC-HQ-DAM-001 v1.1, or historical checkpoints.

The earlier TA-001 recommendation for Gemini Developer API remains a historical candidate recommendation, not a CEO-approved provider decision. This new document records the CEO's Gemini Plus direction and the unresolved technical incompatibility. A future TA revision must preserve the history and explicitly reconcile the provider decision after feasibility evidence is available.
