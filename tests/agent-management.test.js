const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const appSource = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const PROFILE_KEYS = ["mission","jobDescription","responsibilities","authority","sops","inputOutput","kpi","reporting","handoff","communication","systemPrompt","implementation","ceoAcceptance"];

function createHarness(storage = {}) {
  const listeners = {};
  const alerts = [];
  let promptAnswer = null;
  const mainContent = { innerHTML: '' };

  const document = {
    addEventListener(type, callback) {
      listeners[type] = callback;
    },
    getElementById(id) {
      return id === 'mainContent' ? mainContent : null;
    },
    querySelectorAll() {
      return [];
    }
  };

  class MockFormData {
    constructor(form) {
      this.entries = Object.entries(form.values || {});
    }
    [Symbol.iterator]() {
      return this.entries[Symbol.iterator]();
    }
  }

  const localStorage = {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(storage, key) ? storage[key] : null;
    },
    setItem(key, value) {
      storage[key] = String(value);
    }
  };

  const window = {
    addEventListener() {},
    confirm() { return true; },
    prompt() { return promptAnswer; },
    setPromptAnswer(value) { promptAnswer = value; }
  };

  const context = {
    document,
    window,
    localStorage,
    navigator: {},
    location: { hash: '' },
    alert(message) { alerts.push(String(message)); },
    FormData: MockFormData,
    console
  };

  vm.createContext(context);
  vm.runInContext(appSource, context, { filename: 'app.js' });

  function clickAgentAction(agentId, action) {
    const button = { dataset: { agentId, agentAction: action } };
    listeners.click({
      target: {
        closest(selector) {
          return selector === '[data-agent-action]' ? button : null;
        }
      }
    });
  }

  function submitForm(id, values, agentId) {
    const form = {
      id,
      dataset: agentId ? { agentFormId: agentId } : {},
      values
    };
    listeners.submit({ target: form, preventDefault() {} });
  }

  function getState() {
    return JSON.parse(JSON.stringify(vm.runInContext('db', context)));
  }

  return { alerts, clickAgentAction, getState, setPromptAnswer: window.setPromptAnswer, storage, submitForm };
}

function newAgentValues(name) {
  return { customName: name, title: 'QA Agent', department: 'Quality Assurance' };
}

function completeProfileValues(name) {
  const values = { customName: name, title: 'QA Agent', department: 'Quality Assurance' };
  PROFILE_KEYS.forEach((key) => { values['profile_' + key] = 'QA verified: ' + key; });
  return values;
}

test('initial 12 agents are seeded as DRAFT', () => {
  const harness = createHarness();
  const agents = harness.getState().agents;
  assert.equal(agents.length, 12);
  assert.ok(agents.every((agent) => agent.status === 'DRAFT'));
  assert.equal(agents[0].id, 'AG-001');
  assert.equal(agents[11].id, 'AG-012');
});

test('Agent IDs increase monotonically and are not reused after archive/restore', () => {
  const harness = createHarness();
  harness.submitForm('agentCreateForm', newAgentValues('QA One'));
  assert.equal(harness.getState().agents.at(-1).id, 'AG-013');

  harness.clickAgentAction('AG-013', 'archive');
  assert.equal(harness.getState().agents.at(-1).status, 'ARCHIVED');

  harness.clickAgentAction('AG-013', 'restore');
  assert.equal(harness.getState().agents.at(-1).status, 'INACTIVE');
  assert.equal(harness.getState().agents.at(-1).id, 'AG-013');

  harness.submitForm('agentCreateForm', newAgentValues('QA Two'));
  const state = harness.getState();
  assert.equal(state.agents.at(-1).id, 'AG-014');
  assert.deepEqual(state.issuedAgentIds.slice(-2), ['AG-013', 'AG-014']);
});

test('rename changes Custom Name without changing permanent Agent ID', () => {
  const harness = createHarness();
  harness.setPromptAnswer('Renamed QA Agent');
  harness.clickAgentAction('AG-001', 'rename');
  const agent = harness.getState().agents.find((item) => item.id === 'AG-001');
  assert.equal(agent.customName, 'Renamed QA Agent');
  assert.equal(agent.id, 'AG-001');
});

test('activation is blocked until all profile sections are complete', () => {
  const harness = createHarness();
  harness.clickAgentAction('AG-001', 'activate');
  assert.equal(harness.getState().agents[0].status, 'DRAFT');
  assert.ok(harness.alerts.some((message) => message.includes('lengkapi seluruh 14 bagian profil')));
});

test('complete profile plus explicit CEO confirmation permits local prototype activation', () => {
  const harness = createHarness();
  harness.submitForm('agentEdit-AG-001', completeProfileValues('Chief of Staff'), 'AG-001');
  harness.clickAgentAction('AG-001', 'activate');
  const agent = harness.getState().agents[0];
  assert.equal(agent.status, 'ACTIVE');
  assert.equal(agent.ceoAccepted, true);
});

test('Agent ID sequence and lifecycle records survive a browser-storage reload', () => {
  const storage = {};
  const firstSession = createHarness(storage);
  firstSession.submitForm('agentCreateForm', newAgentValues('Persistent QA Agent'));
  const secondSession = createHarness(storage);
  const state = secondSession.getState();
  assert.equal(state.agents.at(-1).id, 'AG-013');
  assert.equal(state.agentSequence, 14);
  assert.ok(state.activity.some((entry) => entry.detail.includes('AG-013')));
});

test('corrupt localStorage JSON falls back to safe seeded agents instead of crashing', () => {
  const harness = createHarness({ adc_hq_data: '{invalid-json' });
  const state = harness.getState();
  assert.equal(state.agents.length, 12);
  assert.ok(state.agents.every((agent) => agent.status === 'DRAFT'));
  assert.equal(state.agentSequence, 13);
  assert.ok(harness.alerts.some((message) => message.includes('Data lokal ADC tidak dapat dibaca')));
});
