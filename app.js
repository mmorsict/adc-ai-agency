'use strict';

const INITIAL_AGENTS = [
  ['AG-001', 'Chief of Staff / Project Manager'],
  ['AG-002', 'Research & Market Intelligence'],
  ['AG-003', 'Product Strategist'],
  ['AG-004', 'Product Creator'],
  ['AG-005', 'Brand & Social Media Strategist'],
  ['AG-006', 'Copywriter'],
  ['AG-007', 'Creative Director'],
  ['AG-008', 'Scriptwriter'],
  ['AG-009', 'Video & Animation Producer'],
  ['AG-010', 'Quality Assurance'],
  ['AG-011', 'Business Analyst'],
  ['AG-012', 'Sales & Partnership']
];

const DEFAULTS = {
  projects: [], outputs: [], approvals: [], knowledge: [],
  notifications: [], activity: [], transactions: [], memories: [],
  agents: null, agentSequence: 13, issuedAgentIds: [],
  settings: { company: 'AI DIGITAL CREATIVE AGENCY', currency: 'IDR' }
};

function loadData() {
  try {
    const stored = JSON.parse(localStorage.getItem('adc_hq_data') || '{}');
    const data = Object.assign({}, DEFAULTS, stored, {
      settings: Object.assign({}, DEFAULTS.settings, stored.settings || {})
    });
    const seed = INITIAL_AGENTS.map(function (item) {
      return { id: item[0], customName: item[1], title: item[1], department: departmentFor(item[0]),
        status: 'DRAFT', profileComplete: false, ceoAccepted: false, profile: {},
        createdAt: new Date().toISOString() };
    });
    if (!Array.isArray(data.agents)) data.agents = seed;
    if (!Array.isArray(data.issuedAgentIds)) data.issuedAgentIds = [];
    data.agents.forEach(function (agent) {
      if (data.issuedAgentIds.indexOf(agent.id) === -1) data.issuedAgentIds.push(agent.id);
    });
    const maxIssued = data.issuedAgentIds.reduce(function (max, id) {
      const match = /^AG-(\d+)$/.exec(id);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0);
    data.agentSequence = Math.max(Number(data.agentSequence) || 1, maxIssued + 1, 13);
    return data;
  } catch (error) {
    const fallback = JSON.parse(JSON.stringify(DEFAULTS));
    fallback.agents = INITIAL_AGENTS.map(function (item) {
      return { id: item[0], customName: item[1], title: item[1], department: departmentFor(item[0]),
        status: 'DRAFT', profileComplete: false, ceoAccepted: false, profile: {},
        createdAt: new Date().toISOString() };
    });
    fallback.issuedAgentIds = fallback.agents.map(function (agent) { return agent.id; });
    fallback.agentSequence = 13;
    if (typeof alert === 'function') {
      alert('Data lokal ADC tidak dapat dibaca. Direktori Agent dibuka dalam status DRAFT agar aplikasi tetap dapat digunakan. Periksa backup sebelum memasukkan data baru.');
    }
    return fallback;
  }
}

let db = loadData();

function save() {
  try {
    localStorage.setItem('adc_hq_data', JSON.stringify(db));
    return true;
  } catch (error) {
    alert('Data tidak dapat disimpan. Periksa kapasitas penyimpanan browser.');
    return false;
  }
}

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return entities[character];
  });
}

function log(action, detail) {
  const timestamp = new Date().toISOString();
  db.activity.unshift({ time: timestamp, action: action, detail: detail });
  db.notifications.unshift({ time: timestamp, text: action + ': ' + detail, read: false });
  save();
}

function money(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', maximumFractionDigits: 0
  }).format(Number(amount) || 0);
}

function table(headers, rows) {
  const heading = headers.map(function (item) { return '<th>' + esc(item) + '</th>'; }).join('');
  const body = rows.length ? rows.join('') :
    '<tr><td colspan="' + headers.length + '">Belum ada data.</td></tr>';
  return '<div class="table-wrap"><table><thead><tr>' + heading +
    '</tr></thead><tbody>' + body + '</tbody></table></div>';
}

function card(title, body) {
  return '<section class="panel"><h2>' + title + '</h2>' + body + '</section>';
}

function form(id, fields) {
  return '<form id="' + id + '" class="inline-form">' + fields +
    '<button class="button" type="submit">Simpan</button></form>';
}

function page(title, description, body) {
  return '<header class="page-head"><p class="eyebrow">ADC / WORKSPACE</p><h1>' +
    title + '</h1><p class="muted">' + description + '</p></header>' + body;
}

function renderOverview() {
  const pending = db.approvals.filter(function (item) { return item.status === 'PENDING'; }).length;
  const shortcuts = [
    ['virtual-office', 'Virtual Office'], ['outputs', 'Output Library'],
    ['business-intelligence', 'Business Intelligence'], ['approvals', 'Approval Center'],
    ['knowledge', 'Knowledge Base'], ['notifications', 'Notifications'],
    ['activity', 'Activity Logs'], ['automation', 'Automation Center']
  ];
  const links = shortcuts.map(function (item) {
    return '<a class="quick-card" href="#' + item[0] + '">' + item[1] + '</a>';
  }).join('');
  return page('Company overview', 'Ringkasan data lokal aplikasi.',
    '<div class="stats">' +
      '<div class="stat">AGENTS<strong>' + db.agents.filter(function (a) { return a.status !== "ARCHIVED"; }).length + '</strong></div>' +
      '<div class="stat">PROJECTS<strong>' + db.projects.length + '</strong></div>' +
      '<div class="stat">APPROVALS<strong>' + pending + '</strong></div>' +
      '<div class="stat">OUTPUTS<strong>' + db.outputs.length + '</strong></div>' +
    '</div>' +
    card('All modules', '<div class="quick-grid">' + links + '</div>') +
    card('System status', '<div class="notice">Frontend navigation and local records only. Backend, authentication, RBAC enforcement, AI runtime and 3D office are not implemented.</div>')
  );
}

function departmentFor(id) {
  const n = Number(String(id).replace('AG-', ''));
  if ([1,10,11].indexOf(n) >= 0) return 'Executive & Operations';
  if ([3,4].indexOf(n) >= 0) return 'Digital Product Studio';
  if ([2,5,6,12].indexOf(n) >= 0) return 'Media & Marketing Studio';
  if ([7,8,9].indexOf(n) >= 0) return 'Creative & Animation Studio';
  return 'Unassigned';
}
const PROFILE_FIELDS = [
  ['mission','2. Mission Statement'],['jobDescription','3. Job Description'],
  ['responsibilities','4. Responsibilities'],['authority','5. Authority & Limitations'],
  ['sops','6. SOPs'],['inputOutput','7. Input & Output'],['kpi','8. KPI & Performance'],
  ['reporting','9. Reporting Format'],['handoff','10. Handoff Protocol'],
  ['communication','11. Communication Protocol'],['systemPrompt','12. Permanent Gemini System Prompt'],
  ['implementation','13. Implementation Guide'],['ceoAcceptance','14. CEO Acceptance']
];
function profileEditor(agent, prefix) {
  return PROFILE_FIELDS.map(function (field) {
    const value = agent && agent.profile ? agent.profile[field[0]] || '' : '';
    return '<label class="agent-profile-field">' + esc(field[1]) +
      '<textarea name="' + prefix + field[0] + '" rows="' +
      (field[0] === 'systemPrompt' || field[0] === 'sops' ? 5 : 2) + '">' +
      esc(value) + '</textarea></label>';
  }).join('');
}
function renderAgentCard(agent) {
  const archived = agent.status === 'ARCHIVED';
  const actions = archived
    ? '<button type="button" data-agent-action="restore" data-agent-id="' + esc(agent.id) + '">Restore</button>'
    : (agent.status === 'ACTIVE'
      ? '<button type="button" data-agent-action="deactivate" data-agent-id="' + esc(agent.id) + '">Deactivate</button>'
      : '<button type="button" data-agent-action="activate" data-agent-id="' + esc(agent.id) + '">Activate</button>') +
      '<button type="button" class="danger-button" data-agent-action="archive" data-agent-id="' + esc(agent.id) + '">Archive</button>';
  const complete = PROFILE_FIELDS.every(function (f) {
    return String((agent.profile || {})[f[0]] || '').trim().length > 0;
  });
  return '<details class="agent-record"><summary><span class="agent-id">' + esc(agent.id) +
    '</span><b>' + esc(agent.customName) + '</b><small>' + esc(agent.title) + ' · ' +
    esc(agent.department) + ' · ' + esc(agent.status) + '</small></summary><div class="agent-record-body">' +
    '<p class="muted">Profile: ' + (complete ? '14/14 sections filled' : 'INCOMPLETE') +
    ' · Runtime: NOT CONNECTED · Task readiness: NOT ENABLED</p><div class="agent-actions">' +
    actions + '<button type="button" data-agent-action="rename" data-agent-id="' + esc(agent.id) +
    '">Rename</button><button type="button" data-agent-action="edit" data-agent-id="' + esc(agent.id) +
    '">Edit profile</button><button type="button" disabled title="Menunggu backend dan perlindungan histori">Hard Delete — locked</button></div>' +
    '<form class="agent-edit-form" id="agentEdit-' + esc(agent.id) + '" data-agent-form-id="' + esc(agent.id) + '">' +
    '<div class="agent-identity-grid"><label>Agent ID<input value="' + esc(agent.id) + '" disabled></label>' +
    '<label>Custom Name<input name="customName" value="' + esc(agent.customName) + '" required></label>' +
    '<label>Job Title<input name="title" value="' + esc(agent.title) + '" required></label>' +
    '<label>Department<input name="department" value="' + esc(agent.department) + '" required></label></div>' +
    '<div class="agent-profile-grid">' + profileEditor(agent, 'profile_') + '</div>' +
    '<button class="button" type="submit">Save agent profile</button></form></div></details>';
}
function renderAgents() {
  const groups = [['Active Agents','ACTIVE'],['Draft Agents','DRAFT'],
    ['Inactive Agents','INACTIVE'],['Archived Agents','ARCHIVED']];
  const nextId = 'AG-' + String(db.agentSequence).padStart(3, '0');
  const fields = '<div class="agent-identity-grid"><label>Next Agent ID<input value="' + nextId +
    '" disabled></label><label>Custom Name<input name="customName" placeholder="Nama bebas pilihan CEO" required></label>' +
    '<label>Job Title<input name="title" placeholder="Jabatan Agent" required></label>' +
    '<label>Department<input name="department" placeholder="Departemen" required></label></div>' +
    '<div class="agent-profile-grid">' + profileEditor(null, 'profile_') + '</div>';
  const sections = groups.map(function (group) {
    const list = db.agents.filter(function (agent) { return agent.status === group[1]; });
    return card(group[0] + ' (' + list.length + ')', list.length
      ? list.map(renderAgentCard).join('') : '<p class="muted">Belum ada Agent.</p>');
  }).join('');
  return page('AI Agents', 'Daftar Agent, status lifecycle, memory dan keselamatan. Agent baru selalu dimulai sebagai DRAFT.',
    '<div class="agent-toolbar"><span class="muted">12 Agent awal · CEO approval tetap wajib untuk aktivasi.</span>' +
    '<button class="button" type="button" data-open-agent-form aria-label="Add New Agent">＋ Add New Agent</button></div>' +
    sections + card('Lifecycle safety', '<div class="notice">Hard Delete dikunci sampai backend, authentication/RBAC, rekonsiliasi task, dan perlindungan referensi historis tersedia.</div>') +
    '<div class="modal-backdrop" id="agentCreateModal" hidden><section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="agentModalTitle">' +
    '<div class="modal-head"><div><p class="eyebrow">AGENTS / NEW RECORD</p><h2 id="agentModalTitle">Add New Agent</h2></div>' +
    '<button type="button" class="icon-button" data-close-agent-form aria-label="Close">×</button></div>' +
    '<form id="agentCreateForm">' + fields + '<div class="modal-actions"><button type="button" class="secondary-button" data-close-agent-form>Cancel</button>' +
    '<button class="button" type="submit">Create Agent as Draft</button></div></form>' +
    '<p class="muted">ID berikutnya: ' + nextId + '. Semua 14 bagian profil tetap menggunakan urutan yang berlaku.</p></section></div>'
  );
}
function renderProjects() {
  const rows = db.projects.map(function (item, index) {
    return '<tr><td>' + esc(item.name) + '</td><td>' + esc(item.owner) +
      '</td><td>' + esc(item.status) + '</td><td><button type="button" data-del="projects" data-id="' +
      index + '">Hapus</button></td></tr>';
  });
  return page('Projects', 'Project tracker lokal.',
    card('Create project', form('projectForm',
      '<input name="name" placeholder="Nama proyek" required>' +
      '<input name="owner" placeholder="Agent / PIC">' +
      '<select name="status"><option>BACKLOG</option><option>ASSIGNED</option><option>IN PROGRESS</option><option>ON HOLD</option></select>'
    )) + card('Project tracker', table(['Nama', 'PIC', 'Status', ''], rows))
  );
}

function renderOutputs() {
  const rows = db.outputs.map(function (item) {
    return '<tr><td>' + esc(item.name) + '</td><td>' + esc(item.type) +
      '</td><td>' + esc(item.status) + '</td></tr>';
  });
  return page('Output Library', 'Katalog metadata output. File belum diunggah di sini.',
    card('Register output', form('outputForm',
      '<input name="name" placeholder="Nama output" required>' +
      '<input name="type" placeholder="Jenis"><input name="status" value="DRAFT">'
    )) + card('Outputs', table(['Nama', 'Jenis', 'Status'], rows))
  );
}

function renderApprovals() {
  const rows = db.approvals.map(function (item, index) {
    const actions = item.status === 'PENDING'
      ? '<button type="button" data-dec="APPROVED" data-id="' + index + '">Approve</button> ' +
        '<button type="button" data-dec="REVISION" data-id="' + index + '">Revision</button> ' +
        '<button type="button" data-dec="ON HOLD" data-id="' + index + '">Hold</button>'
      : '—';
    return '<tr><td>' + esc(item.item) + '</td><td>' + esc(item.agent) +
      '</td><td>' + esc(item.status) + '</td><td>' + actions + '</td></tr>';
  });
  return page('Approval Center', 'Pencatatan keputusan CEO; bukan approval eksternal.',
    card('Submit item', form('approvalForm',
      '<input name="item" placeholder="Pekerjaan / keputusan" required>' +
      '<input name="agent" placeholder="Agent ID">'
    )) + card('Queue', table(['Item', 'Agent', 'Status', 'Decision'], rows))
  );
}

function renderKnowledge() {
  const rows = db.knowledge.map(function (item) {
    return '<tr><td>' + esc(item.title) + '</td><td>' + esc(item.location) + '</td></tr>';
  });
  return page('Knowledge Base', 'Indeks referensi manual; file sumber tetap di Drive.',
    card('Add reference', form('knowledgeForm',
      '<input name="title" placeholder="Judul dokumen" required>' +
      '<input name="location" placeholder="Lokasi / URL">'
    )) + card('References', table(['Judul', 'Lokasi'], rows))
  );
}

function renderNotifications() {
  const rows = db.notifications.map(function (item) {
    return '<tr><td>' + new Date(item.time).toLocaleString('id-ID') +
      '</td><td>' + esc(item.text) + '</td><td>' + (item.read ? 'Read' : 'Unread') + '</td></tr>';
  });
  return page('Notifications', 'Notifikasi aktivitas lokal.',
    card('Inbox', '<button type="button" data-action="read">Tandai semua dibaca</button>' +
      table(['Waktu', 'Pesan', 'Status'], rows))
  );
}

function renderActivity() {
  const rows = db.activity.map(function (item) {
    return '<tr><td>' + new Date(item.time).toLocaleString('id-ID') +
      '</td><td>' + esc(item.action) + '</td><td>' + esc(item.detail) + '</td></tr>';
  });
  return page('Activity Logs', 'Riwayat lokal browser; bukan audit server.',
    card('Recent activity', table(['Waktu', 'Aksi', 'Detail'], rows))
  );
}

function renderBusinessIntelligence() {
  const income = db.transactions.filter(function (item) { return item.kind === 'INCOME'; })
    .reduce(function (sum, item) { return sum + item.amount; }, 0);
  const expense = db.transactions.filter(function (item) { return item.kind === 'EXPENSE'; })
    .reduce(function (sum, item) { return sum + item.amount; }, 0);
  const rows = db.transactions.map(function (item) {
    return '<tr><td>' + esc(item.label) + '</td><td>' + esc(item.kind) +
      '</td><td>' + money(item.amount) + '</td></tr>';
  });
  return page('Business Intelligence', 'Finansial berdasarkan transaksi yang dimasukkan CEO.',
    card('Record transaction', form('transactionForm',
      '<input name="label" placeholder="Keterangan" required>' +
      '<select name="kind"><option>INCOME</option><option>EXPENSE</option></select>' +
      '<input name="amount" type="number" min="1" placeholder="Nominal IDR" required>'
    )) +
    '<div class="stats">' +
      '<div class="stat">INCOME<strong>' + money(income) + '</strong></div>' +
      '<div class="stat">EXPENSE<strong>' + money(expense) + '</strong></div>' +
      '<div class="stat">NET<strong>' + money(income - expense) + '</strong></div>' +
    '</div>' +
    card('Transactions', table(['Keterangan', 'Jenis', 'Nominal'], rows))
  );
}

function renderVirtualOffice() {
  return page('Virtual Office', 'Home interface ADC. Tampilan divisi saat ini masih berupa preview 2D; 3D dan live avatar belum tersedia.',
    '<div class="office-stage">' +
      '<div class="office-stage-head"><div><p class="eyebrow">ADC / HOME</p><h2>Agency floor</h2><p class="muted">Pilih divisi untuk melihat area kerja.</p></div>' +
      '<span class="status-chip">PREVIEW MODE</span></div>' +
      '<div class="office-grid">' +
        '<div data-office="executive">EXECUTIVE &amp; OPERATIONS<br><small>AG-001 · AG-010 · AG-011</small></div>' +
        '<div data-office="product">DIGITAL PRODUCT STUDIO<br><small>AG-003 · AG-004</small></div>' +
        '<div data-office="media">MEDIA &amp; MARKETING<br><small>AG-002 · AG-005 · AG-006 · AG-012</small></div>' +
        '<div data-office="creative">CREATIVE &amp; ANIMATION<br><small>AG-007 · AG-008 · AG-009</small></div>' +
      '</div>' +
      '<div class="office-controls"><button type="button" class="glass-icon-button" data-action="camera-menu" aria-label="Pilih kamera">⌖ <span>Camera view</span></button>' +
      '<button type="button" class="glass-icon-button" data-action="roomchat" aria-label="Open AI and CEO Roomchat">▤ <span>Roomchat</span></button></div>' +
      '<div class="camera-menu" id="cameraMenu" hidden><b>Camera view</b><button type="button" data-camera="all">Show all office</button>' +
      '<button type="button" data-camera="executive">Executive & Operations</button><button type="button" data-camera="product">Digital Product Studio</button>' +
      '<button type="button" data-camera="media">Media & Marketing</button><button type="button" data-camera="creative">Creative & Animation</button></div>' +
      '<div class="modal-backdrop" id="roomchatModal" hidden><section class="modal-panel compact-modal" role="dialog" aria-modal="true" aria-labelledby="roomchatTitle">' +
      '<div class="modal-head"><div><p class="eyebrow">HOME / COMMUNICATION</p><h2 id="roomchatTitle">AI & CEO Roomchat</h2></div><button type="button" class="icon-button" data-close-modal="roomchatModal" aria-label="Close">×</button></div>' +
      '<div class="notice">Roomchat belum terhubung ke backend atau AI runtime. Pesan, instruksi tugas, dan revisi belum dikirim atau disimpan.</div>' +
      '<p class="muted">Konsep ruang bersama CEO dan seluruh Agent akan mengikuti otoritas, izin, audit, privasi, dan Human-in-the-Loop ADC.</p></section></div>' +
    '</div>'
  );
}

function renderAutomation() {
  return page('Automation Center', 'Workflow registry. Tidak ada otomasi aktif.',
    card('Workflow registry',
      '<p>CEO approval handoff — MANUAL / PLANNED</p>' +
      '<p>Agent task assignment — MANUAL / PLANNED</p>' +
      '<p>Weekly business report — MANUAL / PLANNED</p>'
    )
  );
}

function renderCeoControl() {
  return page('CEO Control Center', 'CEO adalah pemegang keputusan final.',
    card('Governance',
      '<div class="notice">Biaya, publikasi, kontrak, perubahan struktur dan handoff penting tetap memerlukan keputusan CEO. RBAC belum ditegakkan oleh backend.</div>'
    )
  );
}

function renderAgentMemory() {
  const rows = db.memories.map(function (item) {
    return '<tr><td>' + esc(item.agent) + '</td><td>' + esc(item.note) + '</td></tr>';
  });
  return page('Agent Memory', 'Catatan manual; tidak dibaca otomatis oleh agent.',
    card('Add note', form('memoryForm',
      '<input name="agent" placeholder="Agent ID"><input name="note" placeholder="Catatan" required>'
    )) + card('Notes', table(['Agent', 'Note'], rows))
  );
}

function renderBackup() {
  return page('Backup & Export', 'Ekspor data lokal browser.',
    card('Data management',
      '<button class="button" type="button" data-action="export">Export JSON</button>' +
      '<p class="muted">Hanya data yang tersimpan pada browser/perangkat ini.</p>'
    )
  );
}

function renderProfile() {
  return page('Profile', 'Informasi profil pengguna dan status akun.',
    card('User profile',
      '<div class="profile-summary"><div class="profile-avatar">CEO</div><div><b>CEO / Workspace Owner</b><p class="muted">Role yang ditampilkan sebagai label workspace, bukan hasil autentikasi server.</p></div></div>' +
      '<div class="profile-details"><div><span>Login email</span><b>Belum tersedia — autentikasi belum diimplementasikan</b></div>' +
      '<div><span>Session</span><b>Local prototype · no authenticated session</b></div></div>' +
      '<div class="notice">Jangan masukkan kredensial atau rahasia ke aplikasi ini. Login email baru dapat ditampilkan setelah autentikasi server tersedia.</div>'
    )
  );
}
function renderSettings() {
  return page('Settings', 'Pengaturan lokal dan status kemampuan sistem.',
    card('Company settings',
      '<form id="settingsForm" class="settings-form">' +
        '<label>Nama organisasi<input name="company" value="' + esc(db.settings.company) + '"></label>' +
        '<label>Mata uang<input name="currency" value="' + esc(db.settings.currency) + '"></label>' +
        '<button class="button" type="submit">Save settings</button>' +
      '</form>'
    ) +
    card('System capability',
      '<ul><li>Frontend navigation: IMPLEMENTED</li>' +
      '<li>Local records: IMPLEMENTED</li>' +
      '<li>Authentication / RBAC: NOT IMPLEMENTED</li>' +
      '<li>Backend / database: NOT IMPLEMENTED</li>' +
      '<li>AI runtime: NOT IMPLEMENTED</li><li>3D office: NOT IMPLEMENTED</li></ul>'
    )
  );
}

function renderCategorySubnav(route) {
  const groups = {
    home: [['virtual-office','Virtual Office'],['overview','Overview'],['notifications','Notifications'],['automation','Automation']],
    projects: [['projects','Project Tracker'],['approvals','CEO Approval'],['outputs','Output Library']],
    business: [['business-intelligence','Finance & Transactions']],
    agents: [['agents','Agents List'],['agent-memory','Agents Memory']],
    settings: [['profile','Profile'],['activity','Logs Activity'],['knowledge','Knowledge Base'],['ceo-control','CEO Control'],['backup','Backups & Export'],['settings','Company & System Settings']]
  };
  const category = {
    overview:'home','virtual-office':'home',notifications:'home',automation:'home',
    projects:'projects',approvals:'projects',outputs:'projects',
    'business-intelligence':'business',agents:'agents','agent-memory':'agents',
    profile:'settings',activity:'settings',knowledge:'settings','ceo-control':'settings',backup:'settings',settings:'settings'
  }[route] || 'home';
  return '<nav class="category-subnav" aria-label="' + category + ' modules">' +
    groups[category].map(function (item) {
      return '<a href="#' + item[0] + '" class="' + (route === item[0] ? 'active' : '') + '">' + item[1] + '</a>';
    }).join('') + '</nav>';
}

function render() {
  const route = location.hash.slice(1) || 'virtual-office';
  const pages = {
    overview: renderOverview, profile: renderProfile, agents: renderAgents, projects: renderProjects,
    outputs: renderOutputs, approvals: renderApprovals, knowledge: renderKnowledge,
    notifications: renderNotifications, activity: renderActivity,
    'business-intelligence': renderBusinessIntelligence,
    'virtual-office': renderVirtualOffice, automation: renderAutomation,
    'ceo-control': renderCeoControl, 'agent-memory': renderAgentMemory,
    backup: renderBackup, settings: renderSettings
  };
  const renderer = pages[route] || renderSettings;
  const main = document.getElementById('mainContent');
  if (main) main.innerHTML = renderCategorySubnav(route) + renderer();
  document.querySelectorAll('[data-route]').forEach(function (link) {
    link.classList.toggle('active', link.dataset.route === route);
  });
  const categoryFor = {
    overview: 'home', 'virtual-office': 'home', notifications: 'home', automation: 'home',
    projects: 'projects', approvals: 'projects', outputs: 'projects',
    'business-intelligence': 'business',
    agents: 'agents', 'agent-memory': 'agents',
    profile: 'settings', activity: 'settings', knowledge: 'settings',
    'ceo-control': 'settings', backup: 'settings', settings: 'settings'
  };
  document.querySelectorAll('.bottom-nav [data-category]').forEach(function (link) {
    link.classList.toggle('active', link.dataset.category === (categoryFor[route] || 'home'));
  });
}

document.addEventListener('click', function (event) {
  const openAgentForm = event.target.closest('[data-open-agent-form]');
  if (openAgentForm) {
    const modal = document.getElementById('agentCreateModal');
    if (modal) { modal.hidden = false; const first = modal.querySelector('input[name="customName"]'); if (first) first.focus(); }
    return;
  }
  if (event.target.closest('[data-close-agent-form]')) {
    const modal = document.getElementById('agentCreateModal');
    if (modal) modal.hidden = true;
    return;
  }
  const cameraButton = event.target.closest('[data-action="camera-menu"]');
  if (cameraButton) {
    const menu = document.getElementById('cameraMenu');
    if (menu) menu.hidden = !menu.hidden;
    return;
  }
  const cameraChoice = event.target.closest('[data-camera]');
  if (cameraChoice) {
    const selected = cameraChoice.dataset.camera;
    document.querySelectorAll('[data-office]').forEach(function (office) {
      office.classList.toggle('office-selected', selected !== 'all' && office.dataset.office === selected);
      office.classList.toggle('office-dimmed', selected !== 'all' && office.dataset.office !== selected);
    });
    const menu = document.getElementById('cameraMenu');
    if (menu) menu.hidden = true;
    return;
  }
  if (event.target.closest('[data-action="roomchat"]')) {
    const modal = document.getElementById('roomchatModal');
    if (modal) modal.hidden = false;
    return;
  }
  const closeModal = event.target.closest('[data-close-modal]');
  if (closeModal) {
    const modal = document.getElementById(closeModal.dataset.closeModal);
    if (modal) modal.hidden = true;
    return;
  }
  if (event.target.classList && event.target.classList.contains('modal-backdrop')) {
    event.target.hidden = true;
    return;
  }
  const agentButton = event.target.closest('[data-agent-action]');
  if (agentButton) {
    const agent = db.agents.find(function (item) { return item.id === agentButton.dataset.agentId; });
    if (!agent) return;
    const action = agentButton.dataset.agentAction;
    if (action === 'edit') {
      const formNode = document.getElementById('agentEdit-' + agent.id);
      if (formNode) formNode.classList.toggle('is-editing');
      return;
    }
    if (action === 'rename') {
      const nextName = window.prompt('Custom Name baru untuk ' + agent.id, agent.customName);
      if (nextName === null || !nextName.trim()) return;
      const duplicate = db.agents.some(function (item) {
        return item.id !== agent.id && item.status !== 'ARCHIVED' &&
          item.customName.toLowerCase() === nextName.trim().toLowerCase();
      });
      if (duplicate && !window.confirm('Nama duplikat. Tetap gunakan?')) return;
      const oldName = agent.customName;
      agent.customName = nextName.trim();
      log('Agent renamed', agent.id + ': ' + oldName + ' → ' + agent.customName);
      render();
      return;
    }
    if (action === 'deactivate') {
      if (!window.confirm('Nonaktifkan ' + agent.id + '? Pastikan task aktif telah ditangani.')) return;
      agent.status = 'INACTIVE';
    } else if (action === 'activate') {
      const complete = PROFILE_FIELDS.every(function (field) {
        return String((agent.profile || {})[field[0]] || '').trim().length > 0;
      });
      if (!complete) {
        alert('Aktivasi ditolak: lengkapi seluruh 14 bagian profil, termasuk CEO Acceptance.');
        return;
      }
      if (!window.confirm('Profil lengkap. CEO menyetujui aktivasi ' + agent.id + '? Runtime AI tetap belum tersedia.')) return;
      agent.ceoAccepted = true;
      agent.status = 'ACTIVE';
    } else if (action === 'archive') {
      if (!window.confirm('Arsipkan ' + agent.id + '? Agent tidak menerima task baru.')) return;
      agent.status = 'ARCHIVED';
    } else if (action === 'restore') {
      if (!window.confirm('Restore ' + agent.id + ' ke Inactive Agents?')) return;
      agent.status = 'INACTIVE';
    }
    log('Agent lifecycle changed', agent.id + ' → ' + agent.status);
    render();
    return;
  }
  const decision = event.target.closest('[data-dec]');
  if (decision) {
    const item = db.approvals[Number(decision.dataset.id)];
    if (!item) return;
    item.status = decision.dataset.dec;
    save();
    log('Approval decision', item.item + ' → ' + item.status);
    render();
    return;
  }

  const deletion = event.target.closest('[data-del]');
  if (deletion) {
    const collection = db[deletion.dataset.del];
    const index = Number(deletion.dataset.id);
    if (Array.isArray(collection) && Number.isInteger(index) && index >= 0 && index < collection.length) {
      collection.splice(index, 1);
      save();
      log('Record deleted', deletion.dataset.del);
      render();
    }
    return;
  }

  const action = event.target.closest('[data-action]');
  if (!action) return;

  if (action.dataset.action === 'read') {
    db.notifications.forEach(function (item) { item.read = true; });
    save();
    render();
  }

  if (action.dataset.action === 'export') {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = 'adc-hq-backup.json';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(objectUrl);
  }
});

document.addEventListener('submit', function (event) {
  const formElement = event.target;
  if (!formElement || !formElement.id) return;
  event.preventDefault();
  const values = Object.fromEntries(new FormData(formElement));

  if (formElement.id === 'agentCreateForm') {
    const customName = String(values.customName || '').trim();
    const duplicate = db.agents.some(function (item) {
      return item.status !== 'ARCHIVED' && item.customName.toLowerCase() === customName.toLowerCase();
    });
    if (duplicate && !window.confirm('Custom Name sudah digunakan. Tetap buat nama duplikat?')) return;
    const id = 'AG-' + String(db.agentSequence).padStart(3, '0');
    if (db.issuedAgentIds.indexOf(id) !== -1) {
      alert('ID bentrok. Pembuatan dibatalkan untuk menjaga keunikan.');
      return;
    }
    const profile = {};
    PROFILE_FIELDS.forEach(function (field) {
      profile[field[0]] = values['profile_' + field[0]] || '';
    });
    db.agents.push({
      id: id, customName: customName, title: String(values.title || '').trim(),
      department: String(values.department || '').trim(), status: 'DRAFT',
      profileComplete: false, ceoAccepted: false, profile: profile,
      createdAt: new Date().toISOString()
    });
    db.issuedAgentIds.push(id);
    db.agentSequence += 1;
    log('Agent created', id + ' — ' + customName + ' (DRAFT)');
    render();
    return;
  }
  if (formElement.dataset.agentFormId) {
    const agent = db.agents.find(function (item) { return item.id === formElement.dataset.agentFormId; });
    if (!agent) return;
    const customName = String(values.customName || '').trim();
    const duplicate = db.agents.some(function (item) {
      return item.id !== agent.id && item.status !== 'ARCHIVED' &&
        item.customName.toLowerCase() === customName.toLowerCase();
    });
    if (duplicate && !window.confirm('Custom Name duplikat. Tetap simpan?')) return;
    const oldName = agent.customName;
    agent.customName = customName;
    agent.title = String(values.title || '').trim();
    agent.department = String(values.department || '').trim();
    PROFILE_FIELDS.forEach(function (field) {
      agent.profile[field[0]] = values['profile_' + field[0]] || '';
    });
    log('Agent profile updated', agent.id + ' (' + oldName + ' → ' + agent.customName + ')');
    render();
    return;
  }
  if (formElement.id === 'projectForm') db.projects.push(values);
  if (formElement.id === 'outputForm') db.outputs.push(values);
  if (formElement.id === 'approvalForm') db.approvals.push(Object.assign(values, { status: 'PENDING' }));
  if (formElement.id === 'knowledgeForm') db.knowledge.push(values);
  if (formElement.id === 'transactionForm') {
    values.amount = Number(values.amount);
    db.transactions.push(values);
  }
  if (formElement.id === 'memoryForm') db.memories.push(values);
  if (formElement.id === 'settingsForm') db.settings = Object.assign({}, db.settings, values);

  save();
  log('Data updated', formElement.id);
  render();
});

window.addEventListener('hashchange', render);
render();

if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function (error) {
      console.warn('Service worker registration failed:', error);
    });
  });
}
