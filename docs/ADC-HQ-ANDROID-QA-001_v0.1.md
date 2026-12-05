# ADC-HQ-ANDROID-QA-001 — CEO Device QA Checklist

- **Document ID:** ADC-HQ-ANDROID-QA-001
- **Version:** 0.1
- **Status:** READY FOR CEO DEVICE EXECUTION
- **Target:** Android Chrome / installed PWA
- **Application:** https://adc-agent-hq.mersht21.workers.dev
- **Purpose:** Validate actual Android behavior that automated Node.js tests cannot observe.

## Safety before testing

1. Do not clear browser data, site data, or PWA storage before testing; localStorage currently contains browser-local records.
2. Do not test Hard Delete.
3. Use the approved AG-013 / AG-014 sequence test. These IDs are permanent and must not be reused; archive test agents after the checks rather than deleting them.
4. If existing data is unexpected or appears missing, stop and report before creating or changing records.
5. Do not enter customer secrets, credentials, payment information, or confidential production data.

## Test sequence

### A. Open and load

- [ ] Open the application in Android Chrome.
- [ ] Confirm the page loads without a blank screen or JavaScript error.
- [ ] Confirm the Overview page is visible.
- [ ] Navigate to Agents and confirm the directory loads.
- [ ] Refresh once and confirm the app remains usable.

### B. Navigation and modules

- [ ] Open Overview.
- [ ] Open Agents.
- [ ] Open Projects.
- [ ] Open Virtual Office.
- [ ] Open Output Library.
- [ ] Open Business Intelligence.
- [ ] Open Approval Center.
- [ ] Open Knowledge Base.
- [ ] Open Notifications.
- [ ] Open Activity Logs.
- [ ] Open Automation Center.
- [ ] Open CEO Control Center.
- [ ] Open Agent Memory.
- [ ] Open Backup & Export.
- [ ] Open Settings.
- [ ] Confirm the mobile bottom navigation can scroll horizontally and does not block page content.

### C. Dynamic Agent Management

- [ ] Confirm AG-001 through AG-012 are initially DRAFT if this browser has no prior local agent records.
- [ ] Create a QA agent and confirm its ID is AG-013 (only if AG-013 has never been issued in this browser data).
- [ ] Rename the test agent and confirm its Agent ID remains unchanged.
- [ ] Edit its job title and department.
- [ ] Deactivate and confirm it appears under Inactive Agents.
- [ ] Archive it and confirm it appears under Archived Agents.
- [ ] Restore it and confirm it returns as INACTIVE.
- [ ] Create the next QA agent and confirm it receives AG-014, not AG-013.
- [ ] Reload the page and confirm IDs, names, lifecycle states, and Activity Logs remain.
- [ ] Confirm activation is blocked while required profile sections are incomplete.
- [ ] Do not activate test agents unless the full profile and explicit CEO acceptance are intentionally completed.

### D. Responsive behavior and PWA

- [ ] Check portrait layout on the actual phone.
- [ ] Check that forms and buttons fit the viewport without unintended horizontal page scrolling.
- [ ] Check that long profile forms can scroll vertically.
- [ ] Check that bottom navigation remains reachable and does not cover primary actions.
- [ ] If the PWA is installed, open it from the home screen and repeat basic navigation.
- [ ] If offline behavior is tested, use a safe moment and confirm the shell loads from cache; do not modify important data while offline.

### E. Evidence and result

Record:
- Android device model and Android version.
- Browser name and version.
- Whether opened in browser or installed PWA.
- Which checklist items passed or failed.
- Screenshots of any error, broken layout, or unexpected status.
- Whether reload persistence passed.

## Acceptance

- **PASS:** All applicable items work on the actual Android device.
- **CONDITIONAL PASS:** Core use works, with non-blocking UI issues documented.
- **FAIL:** App cannot load, data unexpectedly disappears, lifecycle rules fail, or primary navigation is unusable.

Automated test success is not a substitute for this device QA. QA findings must be evaluated before moving the project to the next implementation phase.
