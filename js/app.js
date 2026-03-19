/* ═══════════════════════════════════════════
   AI AGENT BUILDER — app.js v5
   Full usage tracking, run logs, hours saved
   ═══════════════════════════════════════════ */

let isDark = false;
let currentUser = null;
let selectedRole = null;

/* ── ROLE CONFIG ── */
const ROLES = {
  admin: {
    label:'Admin', desc:'Platform head', color:'#b8860b',
    bannerClass:'banner-admin', badgeClass:'badge-gold', accentClass:'gold',
    isAdmin: true, tasks:[], templates:[]
  },
  sales: {
    label:'Sales', desc:'Leads & outreach', color:'#3a5fa0',
    bannerClass:'banner-sales', badgeClass:'badge-blue', accentClass:'blue',
    tasks:['Research leads','Draft outreach emails','Update CRM','Summarise calls'],
    templates:[
      {name:'Lead Digest',     desc:'Weekly lead scan from Gmail → CRM → Slack',         badge:'badge-blue'},
      {name:'Outreach Bot',    desc:'Draft personalised follow-up emails from CRM data',  badge:'badge-blue'},
      {name:'Call Summariser', desc:'Transcribe and summarise sales calls automatically', badge:'badge-blue'},
    ]
  },
  hr: {
    label:'HR', desc:'People & recruiting', color:'#3ab87a',
    bannerClass:'banner-hr', badgeClass:'badge-green', accentClass:'green',
    tasks:['Screen resumes','Send interview invites','Answer candidate FAQs','Onboard new hires'],
    templates:[
      {name:'Resume Screener', desc:'Screen resumes, score fit, send interview invite',       badge:'badge-green'},
      {name:'FAQ Bot',         desc:'Answer candidate questions from HR knowledge base',      badge:'badge-green'},
      {name:'Onboarding Flow', desc:'Auto-send docs and tasks to new hires on Day 1',        badge:'badge-green'},
    ]
  },
  marketing: {
    label:'Marketing', desc:'Content & campaigns', color:'#e8a020',
    bannerClass:'banner-marketing', badgeClass:'badge-amber', accentClass:'amber',
    tasks:['Write captions','Schedule posts','Summarise campaign results','Track competitors'],
    templates:[
      {name:'Caption Writer',      desc:'Generate social captions from product updates',     badge:'badge-amber'},
      {name:'Campaign Summariser', desc:'Auto-summarise campaign performance every month',   badge:'badge-amber'},
      {name:'Competitor Tracker',  desc:'Weekly digest of competitor news and updates',      badge:'badge-amber'},
    ]
  },
  finance: {
    label:'Finance', desc:'Payments & approvals', color:'#e24b4b',
    bannerClass:'banner-finance', badgeClass:'badge-red', accentClass:'red',
    tasks:['Chase approvals','Flag overdue payments','Generate summaries','Reconcile invoices'],
    templates:[
      {name:'Invoice Chaser',  desc:'Flag overdue payments, draft follow-up emails',    badge:'badge-red'},
      {name:'Approval Bot',    desc:'Route approval requests to the right stakeholders',badge:'badge-red'},
      {name:'Monthly Summary', desc:'Auto-generate monthly finance summary reports',    badge:'badge-red'},
    ]
  },
  support: {
    label:'Support', desc:'Tickets & customers', color:'#7c5cbf',
    bannerClass:'banner-support', badgeClass:'badge-purple', accentClass:'purple',
    tasks:['Classify tickets','Draft replies','Escalate issues','Track SLAs'],
    templates:[
      {name:'Ticket Escalator', desc:'Classify tickets, draft replies, escalate unresolved issues', badge:'badge-purple'},
      {name:'Reply Drafter',    desc:'Draft personalised support replies from knowledge base',       badge:'badge-purple'},
      {name:'SLA Monitor',      desc:'Alert team when tickets approach SLA breach',                 badge:'badge-purple'},
    ]
  }
};

/* ── STORAGE KEYS ── */
const STORAGE_KEY = 'aiagent_user';
const AGENTS_KEY  = 'aiagent_agents';
const MEMBERS_KEY = 'aiagent_members';
const LOGS_KEY    = 'aiagent_logs';    /* usage run logs */
const THEME_KEY   = 'aiagent_theme';

/* ── USER ── */
const saveUser  = u => localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
const loadUser  = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return null; } };
const clearUser = () => localStorage.removeItem(STORAGE_KEY);

/* ── AGENTS ── */
function saveAgent(agent) {
  const agents = loadAgents();
  agent.id        = Date.now();
  agent.createdAt = nowStr();
  agent.runCount  = 0;
  agent.totalMins = 0;
  agents.push(agent);
  localStorage.setItem(AGENTS_KEY, JSON.stringify(agents));
  return agent;
}
function loadAgents() { try { return JSON.parse(localStorage.getItem(AGENTS_KEY)) || []; } catch { return []; } }
function deleteAgent(id) {
  localStorage.setItem(AGENTS_KEY, JSON.stringify(loadAgents().filter(a => a.id !== id)));
  /* also remove logs for this agent */
  localStorage.setItem(LOGS_KEY, JSON.stringify(loadLogs().filter(l => l.agentId !== id)));
}
function updateAgentStats(agentId, minsUsed) {
  const agents = loadAgents();
  const idx = agents.findIndex(a => a.id === agentId);
  if (idx !== -1) {
    agents[idx].runCount  = (agents[idx].runCount  || 0) + 1;
    agents[idx].totalMins = (agents[idx].totalMins || 0) + minsUsed;
    agents[idx].lastRun   = nowStr();
    localStorage.setItem(AGENTS_KEY, JSON.stringify(agents));
  }
}

/* ── RUN LOGS ── */
function loadLogs() { try { return JSON.parse(localStorage.getItem(LOGS_KEY)) || []; } catch { return []; } }
function addLog(entry) {
  const logs = loadLogs();
  logs.unshift(entry); /* newest first */
  /* keep last 500 logs */
  if (logs.length > 500) logs.splice(500);
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
}
function runAgent(agentId, agentName, agentRole, runnerName, runnerEmail) {
  /* Simulate run: random duration 8–45 mins */
  const mins = Math.floor(Math.random() * 38) + 8;
  const now  = new Date();
  const log  = {
    id:          Date.now(),
    agentId,
    agentName,
    agentRole,
    runnerName,
    runnerEmail,
    startTime:   now.toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}),
    durationMins: mins,
    status:      'completed',
  };
  addLog(log);
  updateAgentStats(agentId, mins);
  return { mins, log };
}

/* ── MEMBERS ── */
function loadMembers() {
  try {
    const raw = localStorage.getItem(MEMBERS_KEY);
    if (raw) return JSON.parse(raw);
    const defaults = [
      {id:1, name:'Priya Sharma',  email:'priya@company.com',  role:'hr',        initials:'PS', color:'#3ab87a', joinedAt:'Jan 2026'},
      {id:2, name:'Arjun Mehta',   email:'arjun@company.com',  role:'sales',     initials:'AM', color:'#3a5fa0', joinedAt:'Feb 2026'},
      {id:3, name:'Kavya Nair',    email:'kavya@company.com',  role:'marketing', initials:'KN', color:'#e8a020', joinedAt:'Feb 2026'},
      {id:4, name:'Ravi Kumar',    email:'ravi@company.com',   role:'finance',   initials:'RK', color:'#e24b4b', joinedAt:'Mar 2026'},
      {id:5, name:'Sneha Iyer',    email:'sneha@company.com',  role:'support',   initials:'SI', color:'#7c5cbf', joinedAt:'Mar 2026'},
    ];
    localStorage.setItem(MEMBERS_KEY, JSON.stringify(defaults));
    seedDemoAgents();
    return defaults;
  } catch { return []; }
}
function saveMembers(m) { localStorage.setItem(MEMBERS_KEY, JSON.stringify(m)); }
function deleteMember(id) { saveMembers(loadMembers().filter(m => m.id !== id)); }

function seedDemoAgents() {
  if (loadAgents().length > 0) return;
  const seeds = [
    {name:'Lead Digest Agent',   description:'Weekly Gmail scan → CRM → Slack summary',       role:'sales',     trigger:'Every Monday',  tools:['Gmail','Salesforce','Slack'], status:'active', runCount:7,  totalMins:196},
    {name:'Resume Screener',     description:'Screen resumes, score fit, send interview invite',role:'hr',        trigger:'On new email',  tools:['Gmail','Sheets'],            status:'active', runCount:12, totalMins:288},
    {name:'Campaign Summariser', description:'Monthly campaign performance auto-summary',       role:'marketing', trigger:'1st of month',  tools:['Sheets','Slack'],            status:'active', runCount:4,  totalMins:92},
    {name:'Invoice Chaser',      description:'Flag overdue payments, draft follow-up emails',  role:'finance',   trigger:'Every Friday',  tools:['Gmail','Sheets'],            status:'active', runCount:9,  totalMins:207},
    {name:'Ticket Escalator',    description:'Classify tickets, draft replies, escalate issues',role:'support',  trigger:'On new ticket', tools:['Gmail','Slack'],             status:'active', runCount:18, totalMins:396},
  ];
  const now = nowStr();
  seeds.forEach((s,i) => { s.id = 1000 + i; s.createdAt = now; s.lastRun = now; });
  localStorage.setItem(AGENTS_KEY, JSON.stringify(seeds));
  /* seed some demo logs */
  seedDemoLogs(seeds);
}
function seedDemoLogs(agents) {
  if (loadLogs().length > 0) return;
  const runners = [
    {name:'Arjun Mehta',   email:'arjun@company.com',  role:'sales'},
    {name:'Priya Sharma',  email:'priya@company.com',  role:'hr'},
    {name:'Kavya Nair',    email:'kavya@company.com',  role:'marketing'},
    {name:'Ravi Kumar',    email:'ravi@company.com',   role:'finance'},
    {name:'Sneha Iyer',    email:'sneha@company.com',  role:'support'},
  ];
  const logs = [];
  const now = new Date();
  agents.forEach(agent => {
    const runner = runners.find(r => r.role === agent.role) || runners[0];
    for (let i = 0; i < Math.min(agent.runCount || 3, 5); i++) {
      const d = new Date(now - i * 86400000 * (i + 1));
      const mins = Math.floor(Math.random() * 30) + 10;
      logs.push({
        id:           Date.now() + Math.random(),
        agentId:      agent.id,
        agentName:    agent.name,
        agentRole:    agent.role,
        runnerName:   runner.name,
        runnerEmail:  runner.email,
        startTime:    d.toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}),
        durationMins: mins,
        status:       'completed',
      });
    }
  });
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
}

/* ── UTILS ── */
function nowStr() {
  return new Date().toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
}
function minsToHrs(mins) {
  if (mins < 60) return mins + ' min';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ── NAVIGATION ── */
function goTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const t = document.getElementById(pageId);
  if (t) { t.classList.add('active'); window.scrollTo(0, 0); }
  closeUserMenu(); closeModal();
}
function navTo(pageId) {
  goTo(pageId);
  document.querySelectorAll('.bnav-btn, .sidebar-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll(`[data-nav="${pageId}"]`).forEach(b => b.classList.add('active'));
  /* refresh content when navigating */
  if (pageId === 'page-admin-activity') renderAdminActivity();
  if (pageId === 'page-admin-agents')   renderAdminAgents();
  if (pageId === 'page-admin-members')  renderAdminMembers();
  if (pageId === 'page-admin-dashboard') renderAdminDashboard();
  if (pageId === 'page-dashboard')      renderStoredAgents();
}
function setNav(el, pageId) {
  const nav = el.closest('.bottom-nav') || el.closest('.sidebar-nav');
  if (nav) nav.querySelectorAll('.bnav-btn, .sidebar-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  if (pageId) { goTo(pageId); navTo(pageId); }
}

/* ── THEME ── */
function applyTheme(dark) {
  isDark = dark;
  document.body.classList.toggle('dark', isDark);
  document.querySelectorAll('.theme-sun').forEach(el => el.style.display = isDark ? 'flex' : 'none');
  document.querySelectorAll('.theme-moon').forEach(el => el.style.display = isDark ? 'none' : 'flex');
}
function toggleTheme() {
  applyTheme(!isDark);
  if (currentUser) localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
}
function resetToLight() { applyTheme(false); }

/* ── TOAST ── */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

/* ── MODAL ── */
function openModal(title, sub, bodyHtml, footerHtml) {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.querySelector('.modal-title').textContent = title;
  overlay.querySelector('.modal-sub').textContent   = sub;
  overlay.querySelector('#modal-body').innerHTML    = bodyHtml;
  overlay.querySelector('#modal-footer').innerHTML  = footerHtml;
  overlay.classList.add('open');
}
function closeModal() {
  const o = document.getElementById('modal-overlay');
  if (o) o.classList.remove('open');
}

/* ── USER MENU ── */
function toggleUserMenu() { document.querySelectorAll('.user-menu').forEach(m => m.classList.toggle('open')); }
function closeUserMenu()   { document.querySelectorAll('.user-menu').forEach(m => m.classList.remove('open')); }
document.addEventListener('click', e => {
  if (!e.target.closest('.avatar-chip') && !e.target.closest('.user-menu')) closeUserMenu();
});

/* ── ROLE SELECTION ── */
function selectRole(role) {
  selectedRole = role;
  document.querySelectorAll('.role-pill').forEach(p => p.classList.remove('active'));
  const pill = document.querySelector(`.role-pill[data-role="${role}"]`);
  if (pill) pill.classList.add('active');
}

/* ── AUTH ── */
function loginWithGoogle() {
  if (!selectedRole) { showToast('Please select your role first'); return; }
  doLogin('Demo User', 'demo@company.com', selectedRole);
}
function loginWithEmail() {
  if (!selectedRole) { showToast('Please select your role first'); return; }
  const email = (document.getElementById('login-email')?.value || '').trim();
  const name  = (document.getElementById('login-name')?.value  || '').trim();
  if (!email) { showToast('Enter your email'); return; }
  doLogin(name || email.split('@')[0], email, selectedRole);
}
function signupWithEmail() {
  if (!selectedRole) { showToast('Please select your role first'); return; }
  const email = (document.getElementById('signup-email')?.value || '').trim();
  const name  = (document.getElementById('signup-name')?.value  || '').trim();
  if (!email || !name) { showToast('Please fill all fields'); return; }
  doLogin(name, email, selectedRole);
}
function doLogin(name, email, role) {
  const initials = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  currentUser = { name, email, role, initials, avatarColor: ROLES[role]?.color || '#3a5fa0' };
  saveUser(currentUser);
  enterApp();
}
function logout() {
  currentUser = null; clearUser(); selectedRole = null;
  document.querySelectorAll('.role-pill').forEach(p => p.classList.remove('active'));
  localStorage.removeItem(THEME_KEY);
  resetToLight();
  goTo('page-login');
}

/* ── ENTER APP ── */
function enterApp() {
  if (!currentUser) return;
  loadMembers(); /* ensure members + seed agents are initialised */
  renderTopbars();
  renderSidebars();

  if (currentUser.role === 'admin') {
    renderAdminDashboard();
    goTo('page-admin-dashboard');
    document.querySelectorAll('.bnav-btn, .sidebar-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('[data-nav="page-admin-dashboard"]').forEach(b => b.classList.add('active'));
  } else {
    renderRoleDashboard();
    renderMarketplace();
    goTo('page-dashboard');
    setTimeout(() => renderStoredAgents(), 30);
    document.querySelectorAll('.bnav-btn, .sidebar-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('[data-nav="page-dashboard"]').forEach(b => b.classList.add('active'));
  }
}

/* ── TOPBARS + SIDEBARS ── */
function renderTopbars() {
  document.querySelectorAll('.avatar-chip').forEach(chip => {
    chip.querySelector('.avatar-circle').style.background = currentUser.avatarColor;
    chip.querySelector('.avatar-circle').textContent      = currentUser.initials;
    chip.querySelector('.avatar-name').textContent        = currentUser.name;
    chip.querySelector('.avatar-role-tag').textContent    = ROLES[currentUser.role]?.label || currentUser.role;
  });
  document.querySelectorAll('.user-menu-header').forEach(h => {
    h.querySelector('p').textContent    = currentUser.name;
    h.querySelector('span').textContent = currentUser.email;
  });
  document.querySelectorAll('.admin-crown-badge').forEach(el => {
    el.style.display = currentUser.role === 'admin' ? 'inline-flex' : 'none';
  });
}
function renderSidebars() {
  document.querySelectorAll('.sidebar-user-name').forEach(el => el.textContent = currentUser.name);
  document.querySelectorAll('.sidebar-user-role').forEach(el => el.textContent = ROLES[currentUser.role]?.label || '');
  document.querySelectorAll('.sidebar-avatar').forEach(el => {
    el.style.background = currentUser.avatarColor;
    el.textContent = currentUser.initials;
  });
}

/* ══════════════════════════════════════════
   STAFF DASHBOARD
   ══════════════════════════════════════════ */
function renderRoleDashboard() {
  const role = ROLES[currentUser.role];
  if (!role) return;
  const banner = document.getElementById('dash-role-banner');
  if (banner) {
    banner.className = `role-banner ${role.bannerClass}`;
    banner.querySelector('.role-banner-icon').style.background = role.color + '22';
    banner.querySelector('.role-banner-icon svg').style.stroke = role.color;
    banner.querySelector('.banner-title').textContent = `Welcome back, ${currentUser.name.split(' ')[0]}`;
    banner.querySelector('.banner-sub').textContent   = `${role.label} workspace — your agents are ready`;
  }
  renderStoredAgents();
}

function renderStoredAgents() {
  const myAgents  = loadAgents().filter(a => a.role === currentUser.role);
  const myLogs    = loadLogs().filter(l => l.agentRole === currentUser.role);
  const container = document.getElementById('stored-agents-list');
  if (!container) return;

  /* live stats */
  const totalMins  = myAgents.reduce((s, a) => s + (a.totalMins || 0), 0);
  const totalRuns  = myAgents.reduce((s, a) => s + (a.runCount  || 0), 0);
  const s1 = document.getElementById('stat-agents'); if (s1) s1.textContent = myAgents.length;
  const s2 = document.getElementById('stat-runs');   if (s2) s2.textContent = totalRuns;
  const s3 = document.getElementById('stat-hours');
  if (s3) s3.innerHTML = minsToHrs(totalMins);

  if (myAgents.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No agents assigned yet.</p><p style="font-size:12px;color:var(--t3);">Contact your Admin to get agents assigned to your team.</p></div>';
    return;
  }

  const roleColor = ROLES[currentUser.role]?.color || '#3a5fa0';
  const badgeCls  = ROLES[currentUser.role]?.badgeClass || 'badge-blue';
  container.innerHTML = myAgents.map(a => {
    const agentRuns = myLogs.filter(l => l.agentId === a.id);
    const lastLog   = agentRuns[0];
    return `
    <div class="stored-agent-card" style="border-left-color:${roleColor}">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
        <div style="flex:1;min-width:0;">
          <div class="agent-name">${escHtml(a.name)}</div>
          <div class="agent-desc">${escHtml((a.description||'').slice(0,72))}${(a.description||'').length>72?'…':''}</div>
        </div>
        <span class="badge ${a.status==='active'?'badge-green':'badge-amber'}" style="flex-shrink:0;">${a.status||'active'}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px;">
        <div style="background:var(--surface);border-radius:8px;padding:6px;text-align:center;">
          <div style="font-size:15px;font-weight:500;color:var(--t1);">${a.runCount||0}</div>
          <div style="font-size:10px;color:var(--t2);">Total runs</div>
        </div>
        <div style="background:var(--surface);border-radius:8px;padding:6px;text-align:center;">
          <div style="font-size:15px;font-weight:500;color:var(--t1);">${minsToHrs(a.totalMins||0)}</div>
          <div style="font-size:10px;color:var(--t2);">Time saved</div>
        </div>
        <div style="background:var(--surface);border-radius:8px;padding:6px;text-align:center;">
          <div style="font-size:11px;font-weight:500;color:var(--t1);">${a.lastRun ? a.lastRun.split(',')[0] : '—'}</div>
          <div style="font-size:10px;color:var(--t2);">Last run</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div>
          <span class="tag">${a.trigger||'Manual'}</span>
          ${(a.tools||[]).slice(0,2).map(t=>`<span class="tag">${t}</span>`).join('')}
        </div>
        <button class="btn-cta" style="padding:7px 16px;font-size:12px;" onclick="openAgentCardFromDashboard(${a.id})">
          Run now →
        </button>
      </div>
    </div>`;
  }).join('');

  /* recent activity for staff */
  const actContainer = document.getElementById('my-activity-list');
  if (actContainer) {
    const recent = myLogs.slice(0, 5);
    if (recent.length === 0) {
      actContainer.innerHTML = '<p style="font-size:12px;color:var(--t3);padding:8px 0;">No runs yet. Click "Run now" to use an agent.</p>';
    } else {
      actContainer.innerHTML = recent.map(l => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);">
          <div>
            <p style="font-size:13px;font-weight:500;color:var(--t1);margin-bottom:1px;">${escHtml(l.agentName)}</p>
            <span style="font-size:11px;color:var(--t2);">${l.startTime}</span>
          </div>
          <div style="text-align:right;">
            <p style="font-size:12px;font-weight:500;color:var(--t1);">${minsToHrs(l.durationMins)}</p>
            <span class="badge badge-green" style="font-size:10px;">done</span>
          </div>
        </div>`).join('');
    }
  }
}

/* Staff runs an agent */
function staffRunAgent(agentId, agentName, agentRole) {
  showToast(`Running ${agentName}…`);
  setTimeout(() => {
    const result = runAgent(agentId, agentName, agentRole, currentUser.name, currentUser.email);
    showToast(`Done! Saved ${minsToHrs(result.mins)}`);
    renderStoredAgents();
  }, 1200);
}

/* ══════════════════════════════════════════
   ADMIN DASHBOARD
   ══════════════════════════════════════════ */
function renderAdminDashboard() {
  const allAgents  = loadAgents();
  const allMembers = loadMembers();
  const allLogs    = loadLogs();
  const totalMins  = allLogs.reduce((s, l) => s + (l.durationMins || 0), 0);
  const totalRuns  = allLogs.length;

  /* stats row */
  const statsEl = document.getElementById('admin-stats-row');
  if (statsEl) {
    const roleCounts = {};
    Object.keys(ROLES).forEach(r => { roleCounts[r] = allAgents.filter(a=>a.role===r).length; });
    statsEl.innerHTML = `
      <div class="admin-stat"><div class="admin-stat-val">${allAgents.length}</div><div class="admin-stat-lbl">Total agents</div></div>
      <div class="admin-stat"><div class="admin-stat-val">${allMembers.length}</div><div class="admin-stat-lbl">Members</div></div>
      <div class="admin-stat"><div class="admin-stat-val">${totalRuns}</div><div class="admin-stat-lbl">Total runs</div></div>
      <div class="admin-stat"><div class="admin-stat-val" style="color:var(--acc-gold);">${minsToHrs(totalMins)}</div><div class="admin-stat-lbl">Hours saved</div></div>
      <div class="admin-stat"><div class="admin-stat-val">${allAgents.filter(a=>a.status==='active').length}</div><div class="admin-stat-lbl">Active</div></div>
      <div class="admin-stat"><div class="admin-stat-val">${Object.keys(ROLES).filter(r=>r!=='admin').length}</div><div class="admin-stat-lbl">Depts</div></div>
    `;
  }

  /* per-dept breakdown */
  const deptEl = document.getElementById('admin-dept-breakdown');
  if (deptEl) {
    deptEl.innerHTML = Object.entries(ROLES).filter(([r])=>r!=='admin').map(([r, cfg]) => {
      const deptAgents = allAgents.filter(a=>a.role===r);
      const deptLogs   = allLogs.filter(l=>l.agentRole===r);
      const deptMins   = deptLogs.reduce((s,l)=>s+(l.durationMins||0),0);
      return `
        <div style="background:var(--card);border-radius:14px;padding:12px;box-shadow:var(--sh-sm);border-left:3px solid ${cfg.color};">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:13px;font-weight:500;color:var(--t1);">${cfg.label}</span>
            <span class="badge ${cfg.badgeClass}">${deptAgents.length} agents</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <div style="background:var(--surface);border-radius:8px;padding:6px;text-align:center;">
              <div style="font-size:16px;font-weight:500;color:var(--t1);">${deptLogs.length}</div>
              <div style="font-size:10px;color:var(--t2);">Runs</div>
            </div>
            <div style="background:var(--surface);border-radius:8px;padding:6px;text-align:center;">
              <div style="font-size:16px;font-weight:500;color:var(--t1);">${minsToHrs(deptMins)}</div>
              <div style="font-size:10px;color:var(--t2);">Saved</div>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  renderAdminAgents(null, true);
  renderAdminMembers();
  renderAdminActivity(true);
}

/* ── ADMIN: ALL AGENTS ── */
let agentFilter = 'all';
function renderAdminAgents(filter, preview) {
  if (filter !== null && filter !== undefined) agentFilter = filter;
  const allAgents = loadAgents();
  const allLogs   = loadLogs();
  const filtered  = agentFilter === 'all' ? allAgents : allAgents.filter(a => a.role === agentFilter);
  const container = document.getElementById(preview ? 'admin-agents-preview' : 'admin-agents-list');
  if (!container) return;

  document.querySelectorAll('.agent-filter-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.filter === agentFilter);
  });

  const show = preview ? filtered.slice(0, 3) : filtered;
  if (show.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No agents found.</p></div>';
    return;
  }
  const accentMap = {sales:'#3a5fa0',hr:'#3ab87a',marketing:'#e8a020',finance:'#e24b4b',support:'#7c5cbf'};
  container.innerHTML = show.map(a => {
    const agLogs = allLogs.filter(l => l.agentId === a.id);
    const agMins = agLogs.reduce((s,l)=>s+(l.durationMins||0),0);
    return `
    <div class="admin-agent-card" style="border-left-color:${accentMap[a.role]||'#3a5fa0'}">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
        <div style="flex:1;min-width:0;">
          <div class="agent-name">${escHtml(a.name)}</div>
          <div class="agent-desc">${escHtml((a.description||'').slice(0,70))}${(a.description||'').length>70?'…':''}</div>
        </div>
        <button class="btn-danger" onclick="adminDeleteAgent(${a.id})">Delete</button>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <span class="badge ${ROLES[a.role]?.badgeClass||'badge-blue'}">${ROLES[a.role]?.label||a.role}</span>
        <span class="tag">${a.trigger||'Manual'}</span>
        <span style="font-size:11px;color:var(--t2);margin-left:2px;">${a.runCount||0} runs · ${minsToHrs(agMins)} saved</span>
        ${a.lastRun?`<span style="font-size:10px;color:var(--t3);margin-left:auto;">Last: ${a.lastRun}</span>`:''}
      </div>
    </div>`;
  }).join('');
}

function adminDeleteAgent(id) {
  if (!confirm('Delete this agent? All run logs will also be removed.')) return;
  deleteAgent(id);
  showToast('Agent deleted');
  renderAdminDashboard();
}

/* ── ADMIN: ACTIVITY LOG ── */
function renderAdminActivity(preview) {
  const logs = loadLogs();
  const show = preview ? logs.slice(0,5) : logs;
  const container = document.getElementById(preview ? 'admin-activity-preview' : 'admin-activity-list');
  if (!container) return;
  if (show.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No activity yet.</p></div>';
    return;
  }
  const accentMap = {sales:'#3a5fa0',hr:'#3ab87a',marketing:'#e8a020',finance:'#e24b4b',support:'#7c5cbf'};
  container.innerHTML = show.map(l => `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="width:8px;height:8px;border-radius:50%;background:${accentMap[l.agentRole]||'#3a5fa0'};flex-shrink:0;"></div>
      <div style="flex:1;min-width:0;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;">
          <span style="font-size:13px;font-weight:500;color:var(--t1);">${escHtml(l.agentName)}</span>
          <span style="font-size:12px;font-weight:500;color:var(--t1);">${minsToHrs(l.durationMins)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
          <span style="font-size:11px;color:var(--t2);">
            ${escHtml(l.runnerName)} · <span class="badge ${ROLES[l.agentRole]?.badgeClass||'badge-blue'}" style="font-size:10px;">${ROLES[l.agentRole]?.label||l.agentRole}</span>
          </span>
          <span style="font-size:10px;color:var(--t3);">${l.startTime}</span>
        </div>
      </div>
    </div>`).join('');
}

/* ── ADMIN: MEMBERS ── */
function renderAdminMembers() {
  const members   = loadMembers();
  const allLogs   = loadLogs();
  const container = document.getElementById('admin-members-list');
  if (!container) return;
  if (members.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No members yet.</p></div>';
    return;
  }
  container.innerHTML = members.map(m => {
    const mLogs = allLogs.filter(l => l.runnerEmail === m.email);
    const mMins = mLogs.reduce((s,l)=>s+(l.durationMins||0),0);
    return `
    <div class="member-card">
      <div class="member-avatar" style="background:${m.color||'#3a5fa0'}">${escHtml(m.initials)}</div>
      <div class="member-info">
        <div class="member-name">${escHtml(m.name)}</div>
        <div class="member-email">${escHtml(m.email)}</div>
        <div style="margin-top:4px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="badge ${ROLES[m.role]?.badgeClass||'badge-blue'}">${ROLES[m.role]?.label||m.role}</span>
          <span style="font-size:10px;color:var(--t3);">${mLogs.length} runs · ${minsToHrs(mMins)} saved</span>
        </div>
      </div>
      <div class="member-actions">
        <button class="btn-danger" onclick="adminDeleteMember(${m.id})">Remove</button>
      </div>
    </div>`;
  }).join('');
}

function adminDeleteMember(id) {
  if (!confirm('Remove this member?')) return;
  deleteMember(id);
  showToast('Member removed');
  renderAdminDashboard();
}

/* ── ADD MEMBER MODAL ── */
let newMemberRole = null;
function openAddMemberModal() {
  newMemberRole = null;
  openModal(
    'Add new member',
    'Add a team member and assign their role.',
    `<input class="input" id="new-member-name"  type="text"  placeholder="Full name"           style="margin-bottom:8px;"/>
     <input class="input" id="new-member-email" type="email" placeholder="Work email address"  style="margin-bottom:10px;"/>
     <div style="margin-bottom:6px;"><span class="label">Assign role</span></div>
     <div style="display:flex;flex-wrap:wrap;gap:6px;" id="new-member-role-pills">
       ${Object.entries(ROLES).filter(([r])=>r!=='admin').map(([r,cfg])=>`
         <button class="filter-pill" data-role="${r}" onclick="selectNewMemberRole('${r}',this)">${cfg.label}</button>`).join('')}
     </div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button>
     <button class="btn-cta" onclick="submitAddMember()">Add member</button>`
  );
}
function selectNewMemberRole(role, el) {
  newMemberRole = role;
  document.querySelectorAll('#new-member-role-pills .filter-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
}
function submitAddMember() {
  const name  = (document.getElementById('new-member-name')?.value  || '').trim();
  const email = (document.getElementById('new-member-email')?.value || '').trim();
  if (!name || !email) { showToast('Fill name and email'); return; }
  if (!newMemberRole)  { showToast('Select a role'); return; }
  const members  = loadMembers();
  const initials = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  members.push({ id: Date.now(), name, email, role: newMemberRole, initials, color: ROLES[newMemberRole]?.color||'#3a5fa0', joinedAt: new Date().toLocaleDateString('en-GB',{month:'short',year:'numeric'}) });
  saveMembers(members);
  const roleName = ROLES[newMemberRole]?.label || '';
  newMemberRole = null;
  closeModal();
  showToast(`${name} added to ${roleName}`);
  renderAdminDashboard();
}

/* ── ADD AGENT MODAL ── */
let newAgentRole = null;
function openAddAgentModal() {
  newAgentRole = null;
  openModal(
    'Create new agent',
    'Build an agent and assign it to a team.',
    `<textarea class="textarea" id="new-agent-desc" rows="3" placeholder="e.g. Every Monday, scan Gmail for leads and update the CRM..." style="margin-bottom:10px;"></textarea>
     <input class="input" id="new-agent-trigger" type="text" placeholder="Trigger (e.g. Every Monday)" style="margin-bottom:10px;"/>
     <div style="margin-bottom:6px;"><span class="label">Assign to team</span></div>
     <div style="display:flex;flex-wrap:wrap;gap:6px;" id="new-agent-role-pills">
       ${Object.entries(ROLES).filter(([r])=>r!=='admin').map(([r,cfg])=>`
         <button class="filter-pill" data-role="${r}" onclick="selectNewAgentRole('${r}',this)">${cfg.label}</button>`).join('')}
     </div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button>
     <button class="btn-cta" onclick="submitAddAgent()">Create agent</button>`
  );
}
function selectNewAgentRole(role, el) {
  newAgentRole = role;
  document.querySelectorAll('#new-agent-role-pills .filter-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
}
function submitAddAgent() {
  const desc    = (document.getElementById('new-agent-desc')?.value    || '').trim();
  const trigger = (document.getElementById('new-agent-trigger')?.value || 'Every Monday').trim();
  if (!desc)         { showToast('Describe the agent'); return; }
  if (!newAgentRole) { showToast('Assign to a team'); return; }
  const roleName = ROLES[newAgentRole]?.label || '';
  saveAgent({ name: desc.length>50 ? desc.slice(0,48)+'…' : desc, description: desc, role: newAgentRole, trigger, tools:['Gmail','Slack','CRM'], status:'active' });
  newAgentRole = null;
  closeModal();
  showToast(`Agent created for ${roleName} team!`);
  renderAdminDashboard();
}

/* ── MARKETPLACE ── */
function renderMarketplace() {
  const container = document.getElementById('marketplace-content');
  if (!container || !currentUser) return;
  const role = ROLES[currentUser.role];
  if (!role || !role.templates?.length) return;
  const accentMap = {sales:'blue',hr:'green',marketing:'amber',finance:'red',support:'purple'};
  let html = `<p style="font-size:13px;color:var(--t2);margin-bottom:16px;">Templates for ${role.label}</p>`;
  html += role.templates.map(t => `
    <div class="tmpl-card ${accentMap[currentUser.role]||'blue'}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <p>${escHtml(t.name)}</p><span class="badge ${t.badge}">${role.label}</span>
      </div>
      <small>${escHtml(t.desc)}</small>
      <button class="btn-secondary" style="font-size:12px;padding:6px 16px;" onclick="showToast('Template sent to Admin for approval!')">Request from Admin →</button>
    </div>`).join('');
  html += `<p style="font-size:13px;color:var(--t2);margin:16px 0 10px;">Other teams</p>`;
  Object.entries(ROLES).filter(([r]) => r !== currentUser.role && r !== 'admin').forEach(([r, cfg]) => {
    const ac = accentMap[r]||'blue';
    cfg.templates.slice(0,1).forEach(t => {
      html += `<div class="tmpl-card ${ac}"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><p>${escHtml(t.name)}</p><span class="badge badge-${ac}">${cfg.label}</span></div><small>${escHtml(t.desc)}</small></div>`;
    });
  });
  container.innerHTML = html;
}

/* ── UTILS ── */
function setPill(el) {
  const bar = el.closest('.pill-bar');
  if (bar) bar.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
}
function switchAuthTab(tab, el) {
  document.querySelectorAll('.form-sec').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.auth-tab-btn').forEach(t => t.classList.remove('active'));
  const target = document.getElementById(tab);
  if (target) target.classList.add('active');
  el.classList.add('active');
}

/* ── INIT ── */
window.addEventListener('DOMContentLoaded', () => {
  const saved = loadUser();
  if (saved) {
    currentUser = saved;
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'dark') applyTheme(true);
    enterApp();
  } else {
    resetToLight();
  }
});

/* ══════════════════════════════════════════════════
   AGENT CHAT + RUN INTERFACE
   ══════════════════════════════════════════════════ */

let activeChatAgent = null;   /* the agent currently open */
let chatTimerSec    = 0;
let chatTimerRef    = null;
let chatRunning     = false;

/* ── Agent responses by role ── */
const AGENT_RESPONSES = {
  sales: [
    { title:'New lead found', rows:[ ['Name','Rahul Gupta'], ['Company','TechCorp Ltd'], ['Email','rahul@techcorp.com'], ['Source','Gmail — Subject: Interested in your product'] ] },
    { title:'CRM updated', rows:[ ['Records added','3'], ['Duplicates skipped','1'], ['Last sync','Just now'] ] },
    { title:'Slack summary sent', rows:[ ['Channel','#sales-updates'], ['Leads this week','7'], ['Follow-ups due','2'] ] },
    { title:'Outreach drafted', rows:[ ['Template','Follow-up v3'], ['Recipients','4'], ['Scheduled','Tomorrow 9 AM'] ] },
  ],
  hr: [
    { title:'Resume screened', rows:[ ['Candidate','Ananya Krishnan'], ['Score','87 / 100'], ['Match','Senior Developer — Strong fit'], ['Action','Interview invite sent'] ] },
    { title:'Interview scheduled', rows:[ ['Candidate','Vikram Nair'], ['Role','Product Manager'], ['Date','21 Mar 2026, 11 AM'], ['Interviewer','Priya Sharma'] ] },
    { title:'Onboarding checklist', rows:[ ['New hire','Deepa Rao'], ['Day 1 docs','Sent'], ['IT access','Requested'], ['Buddy assigned','Yes'] ] },
  ],
  marketing: [
    { title:'Campaign summary', rows:[ ['Campaign','March Launch'], ['Impressions','48,200'], ['Clicks','3,140'], ['CTR','6.5%'] ] },
    { title:'Caption generated', rows:[ ['Platform','Instagram'], ['Tone','Energetic'], ['Hashtags','#innovation #AI'], ['Status','Ready to post'] ] },
    { title:'Competitor update', rows:[ ['Brand','CompetitorX'], ['New posts','3'], ['Key theme','AI automation'], ['Alert','Price change detected'] ] },
  ],
  finance: [
    { title:'Overdue invoices', rows:[ ['Invoice #','INV-2041'], ['Client','Nexus Corp'], ['Amount','₹84,000'], ['Due','15 Mar — 4 days overdue'] ] },
    { title:'Follow-up drafted', rows:[ ['Recipient','accounts@nexus.com'], ['Subject','Payment reminder — INV-2041'], ['Tone','Professional'], ['Status','Ready to send'] ] },
    { title:'Monthly summary', rows:[ ['Period','March 2026'], ['Total invoiced','₹6.4L'], ['Collected','₹5.1L'], ['Pending','₹1.3L'] ] },
  ],
  support: [
    { title:'Ticket classified', rows:[ ['Ticket','#TKT-4421'], ['Category','Billing issue'], ['Priority','High'], ['Action','Escalated to billing team'] ] },
    { title:'Reply drafted', rows:[ ['Ticket','#TKT-4398'], ['Customer','Meera S.'], ['Template','Refund policy v2'], ['Status','Ready to send'] ] },
    { title:'SLA alert', rows:[ ['Tickets near breach','2'], ['Oldest open','6h 30m'], ['Agent assigned','Sneha Iyer'], ['Action','Reminder sent'] ] },
  ],
};

const SUGGESTIONS = {
  sales:     ['Show new leads',    'Update CRM now',      'Draft follow-ups',  'Send Slack digest'],
  hr:        ['Screen new resumes','Schedule interviews',  'Check onboarding',  'Send invite'],
  marketing: ['Summarise campaign','Generate caption',     'Check competitors', 'Post update'],
  finance:   ['Show overdue invoices','Draft follow-up',   'Monthly summary',   'Flag payments'],
  support:   ['Show open tickets', 'Draft reply',          'Check SLA status',  'Escalate issues'],
};

/* Open agent card from dashboard */
function openAgentCardFromDashboard(agentId) {
  const agent = loadAgents().find(a => a.id === agentId);
  if (!agent) return;
  activeChatAgent = agent;
  /* Go straight to the chat/run screen */
  openAgentChat();
}

/* Open chat / run interface */
function openAgentChat() {
  /* Auto-pick first agent for this user's role if none explicitly set */
  if (!activeChatAgent) {
    const myAgents = loadAgents().filter(a => a.role === currentUser?.role);
    if (myAgents.length === 0) { showToast('No agents assigned yet'); return; }
    activeChatAgent = myAgents[0];
  }
  const agent = activeChatAgent;
  const role  = currentUser?.role || 'sales';

  /* Set chat header */
  const nameEl = document.getElementById('chat-agent-name');
  const name2  = document.getElementById('chat-agent-name2');
  const trig   = document.getElementById('chat-agent-trigger');
  const icon   = document.getElementById('chat-agent-icon');
  if (nameEl) nameEl.textContent = agent.name;
  if (name2)  name2.textContent  = agent.name;
  if (trig)   trig.textContent   = agent.trigger || 'Ask me anything';
  if (icon)   icon.style.background = (ROLES[agent.role]?.color||'#3a5fa0') + '22';

  /* Set badge */
  const badge = document.getElementById('chat-status-badge');
  if (badge) { badge.textContent = 'Ready'; badge.className = 'badge badge-green'; badge.style.marginLeft='8px'; badge.style.fontSize='10px'; }

  /* Reset chat messages */
  const msgs = document.getElementById('chat-messages');
  if (msgs) {
    msgs.innerHTML = `<div class="chat-bubble agent-bubble">
      <p>Hi! I\'m <strong>${escHtml(agent.name)}</strong>. I\'m connected to ${(agent.tools||['your tools']).join(', ')}.</p>
      <p style="margin-top:6px;color:var(--t2);font-size:12px;">Ask me a question or click a suggestion below to get started.</p>
    </div>`;
  }

  /* Reset results */
  const results = document.getElementById('results-panel');
  if (results) results.innerHTML = `<div style="text-align:center;padding:3rem 1rem;color:var(--t3);">
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin:0 auto 12px;display:block;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
    <p style="font-size:13px;">Ask the agent a question to see results here</p>
  </div>`;
  const rCount = document.getElementById('results-count'); if (rCount) rCount.textContent='';
  const rFoot  = document.getElementById('results-footer'); if (rFoot) rFoot.style.display='none';
  const stopBtn= document.getElementById('stop-btn');       if (stopBtn) stopBtn.style.display='none';

  /* Suggestions */
  const suggs = SUGGESTIONS[role] || SUGGESTIONS.sales;
  const suggRow = document.getElementById('chat-suggestions');
  if (suggRow) suggRow.innerHTML = suggs.map(s=>
    `<button class="suggest-chip" onclick="sendChatMessageText('${escHtml(s)}')">${escHtml(s)}</button>`
  ).join('');

  /* Timer reset */
  stopChatTimer();
  chatRunning = false;
  const timerWrap = document.getElementById('chat-timer-wrap');
  if (timerWrap) timerWrap.style.display = 'none';

  goTo('page-agent-chat');
}

/* Send a message */
function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const text  = input?.value.trim();
  if (!text) return;
  if (input) input.value = '';
  sendChatMessageText(text);
}
function sendChatMessageText(text) {
  /* Add user bubble */
  appendChatBubble(text, 'user');
  /* Start agent processing */
  startAgentRun(text);
}

function appendChatBubble(text, who) {
  const msgs = document.getElementById('chat-messages');
  if (!msgs) return;
  const div = document.createElement('div');
  div.className = `chat-bubble ${who === 'user' ? 'user-bubble' : 'agent-bubble'}`;
  div.innerHTML = `<p>${escHtml(text)}</p>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function appendTypingIndicator() {
  const msgs = document.getElementById('chat-messages');
  if (!msgs) return;
  const div = document.createElement('div');
  div.className = 'typing-bubble';
  div.id = 'typing-indicator';
  div.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}
function removeTypingIndicator() {
  document.getElementById('typing-indicator')?.remove();
}

/* Start running the agent */
function startAgentRun(query) {
  if (chatRunning) return;
  chatRunning = true;

  const badge = document.getElementById('chat-status-badge');
  if (badge) { badge.textContent = 'Running'; badge.className = 'badge badge-amber'; }

  const stopBtn = document.getElementById('stop-btn');
  if (stopBtn) stopBtn.style.display = 'flex';

  const results = document.getElementById('results-panel');
  if (results) {
    results.innerHTML = `<div style="text-align:center;padding:2rem 1rem;">
      <div class="progress-bar-wrap"><div class="progress-bar-fill" id="progress-fill" style="width:0%"></div></div>
      <p style="font-size:12px;color:var(--t2);margin-top:8px;" id="progress-label">Connecting to tools…</p>
    </div>`;
  }

  /* Start live timer */
  startChatTimer();

  const timerWrap = document.getElementById('chat-timer-wrap');
  if (timerWrap) timerWrap.style.display = 'flex';

  /* Show typing */
  appendTypingIndicator();

  /* Simulate progress steps */
  const steps = ['Connecting to tools…', 'Scanning data sources…', 'Processing results…', 'Finalising output…'];
  let step = 0;
  const progInterval = setInterval(() => {
    step++;
    const pct = Math.min(step * 25, 90);
    const fillEl  = document.getElementById('progress-fill');
    const labelEl = document.getElementById('progress-label');
    if (fillEl)  fillEl.style.width = pct + '%';
    if (labelEl) labelEl.textContent = steps[Math.min(step-1, steps.length-1)];
    if (step >= 4) clearInterval(progInterval);
  }, 600);

  /* Finish after delay */
  const delay = 2000 + Math.random() * 1500;
  setTimeout(() => {
    clearInterval(progInterval);
    removeTypingIndicator();
    finishAgentRun(query);
  }, delay);
}

function finishAgentRun(query) {
  chatRunning = false;
  stopChatTimer();

  const role = activeChatAgent?.role || currentUser?.role || 'sales';
  const responses = AGENT_RESPONSES[role] || AGENT_RESPONSES.sales;

  /* Pick relevant response based on query keywords, else random */
  let picked = responses[Math.floor(Math.random() * responses.length)];
  const q = query.toLowerCase();
  if (q.includes('lead') || q.includes('gmail')) picked = responses[0] || picked;
  else if (q.includes('crm') || q.includes('update')) picked = responses[1] || picked;
  else if (q.includes('slack') || q.includes('summary')) picked = responses[2] || picked;

  /* Agent reply in chat */
  const replyTexts = [
    `I found ${picked.title.toLowerCase()}. Check the results panel →`,
    `Done! Here are the ${picked.title.toLowerCase()} results.`,
    `Completed: ${picked.title}. All data is in the results panel.`,
  ];
  appendChatBubble(replyTexts[Math.floor(Math.random() * replyTexts.length)], 'agent');

  /* Render result card */
  const results = document.getElementById('results-panel');
  if (results) {
    results.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
      <div class="result-card-header">
        <span class="result-card-title">${escHtml(picked.title)}</span>
        <span class="badge badge-green">Done</span>
      </div>
      ${picked.rows.map(r=>`<div class="result-card-row"><span>${escHtml(r[0])}</span><span>${escHtml(r[1])}</span></div>`).join('')}
    `;
    results.appendChild(card);
  }

  const rCount = document.getElementById('results-count');
  if (rCount) rCount.textContent = '1 result';

  /* Stop badge */
  const badge = document.getElementById('chat-status-badge');
  if (badge) { badge.textContent = 'Done'; badge.className = 'badge badge-green'; }
  const stopBtn = document.getElementById('stop-btn');
  if (stopBtn) stopBtn.style.display = 'none';

  /* Show footer summary */
  const rFoot = document.getElementById('results-footer');
  const rDur  = document.getElementById('results-duration');
  if (rFoot) rFoot.style.display = 'flex';
  if (rDur)  rDur.textContent = `${formatTimer(chatTimerSec)} elapsed`;

  /* Log the run */
  if (activeChatAgent) {
    const mins = Math.max(1, Math.round(chatTimerSec / 60));
    const log = {
      id:           Date.now(),
      agentId:      activeChatAgent.id,
      agentName:    activeChatAgent.name,
      agentRole:    activeChatAgent.role,
      runnerName:   currentUser?.name   || 'User',
      runnerEmail:  currentUser?.email  || '',
      startTime:    nowStr(),
      durationMins: mins,
      status:       'completed',
    };
    addLog(log);
    updateAgentStats(activeChatAgent.id, mins);
  }

  /* Timer stays visible showing final elapsed */
}

function stopAgentRun() {
  if (!chatRunning) return;
  chatRunning = false;
  stopChatTimer();
  removeTypingIndicator();
  appendChatBubble('Run stopped.', 'agent');
  const badge = document.getElementById('chat-status-badge');
  if (badge) { badge.textContent = 'Stopped'; badge.className = 'badge badge-red'; }
  const stopBtn = document.getElementById('stop-btn');
  if (stopBtn) stopBtn.style.display = 'none';
}

/* Go back and refresh dashboard stats */
function stopAgentChat() {
  stopChatTimer();
  chatRunning = false;
  renderStoredAgents();
  navTo('page-agent-card');
}

/* ── TIMER ── */
function startChatTimer() {
  chatTimerSec = 0;
  updateTimerDisplay();
  chatTimerRef = setInterval(() => {
    chatTimerSec++;
    updateTimerDisplay();
  }, 1000);
}
function stopChatTimer() {
  clearInterval(chatTimerRef);
  chatTimerRef = null;
}
function updateTimerDisplay() {
  const el = document.getElementById('chat-timer');
  if (el) el.textContent = formatTimer(chatTimerSec);
}
function formatTimer(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2,'0');
  const s = String(secs % 60).padStart(2,'0');
  return `${m}:${s}`;
}

/* ── OPEN LOGS ── */
function openAgentLogs() {
  if (!activeChatAgent) return;
  const logs = loadLogs().filter(l => l.agentId === activeChatAgent.id);
  let body = logs.length === 0
    ? '<p style="font-size:13px;color:var(--t2);">No runs yet.</p>'
    : logs.slice(0,10).map(l=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);">
          <div>
            <p style="font-size:13px;font-weight:500;color:var(--t1);">${escHtml(l.agentName)}</p>
            <p style="font-size:11px;color:var(--t2);">${l.startTime} · by ${escHtml(l.runnerName)}</p>
          </div>
          <span class="badge badge-green">${minsToHrs(l.durationMins)}</span>
        </div>`).join('');
  openModal('Run history', `Last ${Math.min(logs.length,10)} runs for ${activeChatAgent.name}`,
    `<div style="max-height:300px;overflow-y:auto;">${body}</div>`,
    `<button class="btn-cta full" onclick="closeModal()">Close</button>`
  );
}

/* ── HOOK: clicking Run now on dashboard agent card opens chat ── */
/* Override staffRunAgent to open the chat interface instead */
const _origStaffRun = staffRunAgent;
staffRunAgent = function(agentId, agentName, agentRole) {
  const agent = loadAgents().find(a => a.id === agentId);
  if (agent) {
    activeChatAgent = agent;
    openAgentChat();
  }
};
