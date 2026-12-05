# ADC-HQ-RBAC-001 — CEO Approval Record
**Record ID:** ADC-HQ-RBAC-001-APR-2026-12-05  
**Recorded:** 5 December 2026  
**Approved document:** ADC-HQ-RBAC-001 — Role-Based Access Control & Permission Matrix, Version 0.1  
**Decision authority:** CEO / Founder  
**Decision:** APPROVED

## 1. Approval evidence
On 5 December 2026, the CEO explicitly stated in the project conversation: “Dokumen RBAC udah gua setujui. Laksanakan Project Hingga Selesai bertahap sesuai dengan Konstitusi.”

This record captures that explicit approval. The original RBAC V0.1 document remains preserved unchanged as the approved baseline. This record does not forge or insert a signature into the source DOCX.

## 2. Approved baseline scope
- Initial human user roles are CEO and Guest; Agent is a system entity, not a human user role.
- CEO retains highest authority.
- Guest is read-only and limited to the Virtual Office and sanitized workflow/status presentation.
- Guest cannot access private chat, project details, private outputs, internal knowledge, settings, user/role management, approvals, internal audit logs, or confidential/secret data.
- Default deny, least privilege, resource scoping, server-side enforcement, protected audit trail, and Guest response allowlisting are mandatory.
- Agent tool permissions are separate from human-user roles and scoped to the assigned task.
- All 15 acceptance tests AT-RBAC-01 through AT-RBAC-15 are mandatory before Guest access is enabled.
- Guest public/sanitized output access remains disabled by default.

## 3. Subsequent CEO decisions that resolve V0.1 open items
The following are later decisions, not retroactive edits to V0.1:
- CEO authentication uses email.
- Guest is invitation-only and requires CEO approval.
- Guest has View Only access.
- Guest account/session is limited to five minutes from successful activation, not invitation creation.
- CEO has no forced account/session expiry policy. Technical access tokens must still be finite and revocable so stale bearer tokens cannot bypass revocation.
- Sensitive CEO actions require explicit confirmation and step-up verification where supported.
- Provide logout, session revocation, revoke-all-sessions, account disable, and emergency Guest/invitation revocation controls.

## 4. Implementation gates
Approval of the specification is not proof of implementation. Guest access must remain disabled until:
1. All 15 AT-RBAC tests pass against the server-side enforcement path.
2. Guest response payloads are verified to contain only the approved allowlist.
3. Direct API, IDOR, role escalation, attachment, stale-session, and credential-exposure tests pass.
4. Security/audit events are recorded and cannot be modified by Guest.
5. CEO reviews the test evidence and explicitly authorizes Guest activation.

## 5. Governance and version control
- ADC Master Constitution V1.0 remains supreme and unchanged.
- This approval record supplements RBAC V0.1; it does not modify the Constitution.
- Any change to roles, permissions, data classification, or Guest boundaries requires a new version and CEO approval.
- Preserve RBAC V0.1 and this record as historical artifacts.

## 6. Current status
- RBAC V0.1 approval: **APPROVED — explicit CEO instruction recorded**.
- RBAC implementation: **NOT YET VERIFIED**.
- Guest production activation: **NOT AUTHORIZED by this document alone**.
- Acceptance tests: **PENDING implementation and execution**.
