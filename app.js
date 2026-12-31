(() => {
  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'subjects', label: 'My Subjects' },
    { id: 'timer', label: 'Study Timer' },
    { id: 'history', label: 'Study History' },
    { id: 'tasks', label: 'Tasks & Assignments' },
    { id: 'planner', label: 'Study Planner' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'exams', label: 'Examinations' },
    { id: 'notes', label: 'Notes & Materials' },
    { id: 'flashcards', label: 'Flashcards & Quizzes' },
    { id: 'habits', label: 'Goals & Habits' },
    { id: 'analytics', label: 'Analytics & Reports' },
    { id: 'ai', label: 'AI Study Assistant' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'settings', label: 'Settings' }
  ];

  const STORAGE_KEYS = {
    accounts: 'st_accounts_v1',
    session: 'st_session_v1',
    dataPrefix: 'st_user_data_v1_'
  };

  const DEMO_ACCOUNT = {
    email: 'demo@studytracker.edu',
    passwordHash: btoa('StudyDemo2026!'),
    verified: true,
    profile: {
      name: 'Aarav Nair',
      institution: 'Cochin University of Science & Tech',
      course: 'B.Tech Computer Science',
      department: 'AI & Systems',
      semester: 'Semester 5',
      goals: 'Maintain 9.2 CGPA and finish syllabus 2 weeks early',
      preferredHours: 'Evening (18:00 - 22:30)',
      dailyTargetMins: 180,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata'
    }
  };

  function todayStr() { return new Date().toISOString().slice(0, 10); }
  function daysAgoStr(n) { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); }
  function daysAheadStr(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  function esc(str) { return String(str ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
  function uid(prefix = 'id') { return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`; }

  const seedUserData = () => ({
    settings: { theme: 'light', accent: 'indigo', pomodoro: 25, shortBreak: 5, longBreak: 20, autoNext: false, sound: true, browserNotify: false, privacy: 'private' },
    subjects: [
      { id: 's1', name: 'Data Structures & Algorithms', code: 'CS301', credits: 4, semester: 'Sem 5', teacher: 'Dr. Kavita Menon', color: '#4f46e5', priority: 'High', targetPct: 90, chaptersTotal: 12, chaptersDone: 8, targetHours: 45, examDate: '2027-02-12', desc: 'Trees, graphs, DP, shortest paths' },
      { id: 's2', name: 'Operating Systems', code: 'CS303', credits: 4, semester: 'Sem 5', teacher: 'Prof. R. Krishnan', color: '#10b981', priority: 'Urgent', targetPct: 85, chaptersTotal: 10, chaptersDone: 6, targetHours: 36, examDate: '2027-02-05', desc: 'Scheduling, deadlocks, virtual memory' },
      { id: 's3', name: 'Probability & Statistics', code: 'MA305', credits: 3, semester: 'Sem 5', teacher: 'Dr. Sneha Rao', color: '#7c3aed', priority: 'Medium', targetPct: 80, chaptersTotal: 8, chaptersDone: 5, targetHours: 28, examDate: '2027-02-19', desc: 'Distributions, hypothesis testing' }
    ],
    sessions: [
      { id: 'ss1', date: todayStr(), start: '09:00', end: '09:50', durationMins: 50, subjectId: 's1', topic: 'Dijkstra & Bellman-Ford', type: 'Pomodoro', rating: 5, notes: 'Solved 4 practice problems' },
      { id: 'ss2', date: daysAgoStr(1), start: '19:00', end: '19:45', durationMins: 45, subjectId: 's2', topic: 'Page Replacement Algorithms', type: 'Countdown', rating: 4, notes: 'LRU vs Optimal trace' }
    ],
    tasks: [
      { id: 't1', title: 'Implement AVL Tree rotations', subjectId: 's1', category: 'Projects', priority: 'High', dueDate: todayStr(), status: 'in_progress', subtasks: [{ title: 'LL/RR case', done: true }, { title: 'LR/RL case', done: false }], link: '', notes: '' },
      { id: 't2', title: 'Banker algorithm worksheet', subjectId: 's2', category: 'Assignments', priority: 'Urgent', dueDate: daysAgoStr(1), status: 'todo', subtasks: [], link: '', notes: 'Overdue check' },
      { id: 't3', title: 'Bayes theorem formula sheet', subjectId: 's3', category: 'Revision', priority: 'Medium', dueDate: daysAheadStr(3), status: 'done', subtasks: [], link: '', notes: '' }
    ],
    schedule: [
      { id: 'sc1', day: 'Mon', time: '18:00', durationMins: 60, subjectId: 's2', title: 'Deadlock Revision', recurring: true },
      { id: 'sc2', day: 'Tue', time: '19:30', durationMins: 90, subjectId: 's1', title: 'Graph Problem Set', recurring: true }
    ],
    exams: [
      { id: 'e1', subjectId: 's2', date: '2027-02-05', time: '09:30', location: 'Hall B-204', maxMarks: 100, obtainedMarks: null, prepPct: 60, topics: 'Processes, Semaphores, Paging', notes: 'Revise past 3 papers' },
      { id: 'e2', subjectId: 's1', date: '2027-02-12', time: '14:00', location: 'Hall A-101', maxMarks: 100, obtainedMarks: null, prepPct: 70, topics: 'Trees, Graphs, DP', notes: '' }
    ],
    notes: [
      { id: 'n1', title: 'Deadlock Conditions Summary', subjectId: 's2', folder: 'Revision Notes', tags: ['coffman', 'exam'], pinned: true, body: '1. Mutual Exclusion\n2. Hold & Wait\n3. No Preemption\n4. Circular Wait', link: '' }
    ],
    flashcards: [
      { id: 'f1', subjectId: 's1', front: 'Time complexity of binary heap insert?', back: 'O(log n) worst-case, O(1) amortized', status: 'learning', ease: 2.5, reps: 1 },
      { id: 'f2', subjectId: 's2', front: 'What causes Belady’s anomaly?', back: 'FIFO page replacement on certain reference strings', status: 'difficult', ease: 2.1, reps: 0 }
    ],
    quizzes: [
      { id: 'q1', title: 'OS Quick Check', subjectId: 's2', questions: [
        { q: 'Which scheduling algorithm can cause starvation?', options: ['FCFS', 'SJF (Priority)', 'Round Robin'], answer: 1, explanation: 'Low-priority processes may wait indefinitely.' }
      ], attempts: [] }
    ],
    goals: [
      { id: 'g1', type: 'Daily Study Goal', title: '3 hours of focused study', target: 180, current: 50, unit: 'mins' },
      { id: 'g2', type: 'Subject Completion', title: 'Finish OS Chapters', target: 10, current: 6, unit: 'chapters' }
    ],
    habits: [
      { id: 'h1', name: 'Study every day', target: 'Daily', streak: 4, logs: [todayStr(), daysAgoStr(1), daysAgoStr(2), daysAgoStr(3)] },
      { id: 'h2', name: 'Revise flashcards (15m)', target: 'Daily', streak: 2, logs: [todayStr(), daysAgoStr(1)] }
    ],
    notifications: [
      { id: 'nt1', title: 'Exam approaching: Operating Systems', time: todayStr(), read: false, type: 'exam' },
      { id: 'nt2', title: 'Overdue task: Banker algorithm worksheet', time: todayStr(), read: false, type: 'task' }
    ],
    widgets: { summary: true, subjects: true, exams: true, tasks: true, ai: true, quote: true },
    aiHistory: [
      { role: 'assistant', text: 'Ask me to build a revision plan, break down a topic, generate a quiz, or analyze your recorded study hours.' }
    ],
    resetToken: null
  });

  function loadAccounts() {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.accounts) || 'null');
    if (!raw) {
      const init = [DEMO_ACCOUNT];
      localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(init));
      localStorage.setItem(STORAGE_KEYS.dataPrefix + DEMO_ACCOUNT.email, JSON.stringify(seedUserData()));
      return init;
    }
    return raw;
  }

  const state = {
    route: 'dashboard',
    authView: 'login',
    email: localStorage.getItem(STORAGE_KEYS.session) || null,
    search: '',
    taskView: 'all',
    subjectFilter: 'ALL',
    flashIndex: 0,
    flashFlipped: false,
    focusMode: false,
    timer: { mode: 'pomodoro', seconds: 25 * 60, total: 25 * 60, running: false, subjectId: 's1', topic: '', notes: '', startedAt: null, intervalId: null }
  };

  function getUserData() {
    if (!state.email) return null;
    const key = STORAGE_KEYS.dataPrefix + state.email;
    const existing = JSON.parse(localStorage.getItem(key) || 'null');
    if (existing) return existing;
    const seeded = seedUserData();
    localStorage.setItem(key, JSON.stringify(seeded));
    return seeded;
  }

  function saveUserData(data) {
    if (!state.email) return;
    localStorage.setItem(STORAGE_KEYS.dataPrefix + state.email, JSON.stringify(data));
  }

  function toast(msg) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function playBeep() {
    const data = getUserData();
    if (!data?.settings?.sound) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      osc.frequency.value = 660;
      osc.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 260);
    } catch (_) {}
  }

  function applyTheme(data) {
    const settings = data?.settings || { theme: 'light', accent: 'indigo' };
    document.documentElement.setAttribute('data-theme', settings.theme || 'light');
    document.documentElement.setAttribute('data-accent', settings.accent || 'indigo');
    document.body.classList.toggle('focus-mode', Boolean(state.focusMode));
  }

  function computeMetrics(data) {
    const today = todayStr();
    const sessions = data.sessions || [];
    const todayMins = sessions.filter(s => s.date === today).reduce((a, b) => a + Number(b.durationMins || 0), 0);
    const weekMins = sessions.filter(s => s.date >= daysAgoStr(6)).reduce((a, b) => a + Number(b.durationMins || 0), 0);
    const monthMins = sessions.filter(s => s.date >= daysAgoStr(29)).reduce((a, b) => a + Number(b.durationMins || 0), 0);
    const totalMins = sessions.reduce((a, b) => a + Number(b.durationMins || 0), 0);
    const tasksDone = (data.tasks || []).filter(t => t.status === 'done').length;
    const tasksPending = (data.tasks || []).filter(t => t.status !== 'done').length;
    const streak = Math.max(0, ...(data.habits || []).map(h => Number(h.streak || 0)));
    const xp = sessions.length * 40 + Math.floor(totalMins / 15) * 15 + tasksDone * 25;
    const level = Math.floor(xp / 250) + 1;
    const productivityScore = Math.min(100, Math.round((todayMins / Math.max(1, Number(data.settings?.pomodoro || 25) * 4)) * 60 + (tasksDone ? 25 : 0) + (streak ? 15 : 0)));
    return { todayMins, weekMins, monthMins, totalMins, tasksDone, tasksPending, streak, xp, level, productivityScore };
  }

  function renderAuth() {
    const accounts = loadAccounts();
    const root = document.getElementById('app-root');
    const view = state.authView;

    root.innerHTML = `
      <div class="auth-screen">
        <div class="card auth-card">
          <div class="brand" style="padding:0 0 14px">
            <div class="brand-mark">ST</div>
            <div>
              <div class="brand-title" style="font-size:18px;font-weight:800">STUDY TRACKER</div>
              <div class="brand-sub">Plan Smart. Study Better. Achieve More.</div>
            </div>
          </div>

          <div style="display:flex;gap:6px;margin-bottom:14px">
            <button class="btn btn-sm ${view === 'login' ? 'btn-primary' : ''}" data-auth-tab="login">Sign In</button>
            <button class="btn btn-sm ${view === 'register' ? 'btn-primary' : ''}" data-auth-tab="register">Register</button>
            <button class="btn btn-sm ${view === 'forgot' ? 'btn-primary' : ''}" data-auth-tab="forgot">Reset</button>
          </div>

          ${view === 'login' ? `
            <form id="login-form" class="form-grid" style="grid-template-columns:1fr">
              <label class="field">Email <input type="email" name="email" value="${esc(DEMO_ACCOUNT.email)}" required /></label>
              <label class="field">Password <input type="password" name="password" value="StudyDemo2026!" required /></label>
              <button class="btn btn-primary" type="submit">Sign In to Private Workspace</button>
            </form>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-sm btn-emerald" id="demo-login-btn">Use Demo Account</button>
              <span class="muted">Accounts stored: ${accounts.length}</span>
            </div>
          ` : view === 'register' ? `
            <form id="register-form" class="form-grid" style="grid-template-columns:1fr">
              <label class="field">Full Name <input name="name" required placeholder="Meera Krishnan" /></label>
              <label class="field">Email <input type="email" name="email" required placeholder="meera@university.edu" /></label>
              <label class="field">Institution <input name="institution" placeholder="IIT Madras" /></label>
              <label class="field">Course / Semester <input name="course" placeholder="B.Sc Data Science • Sem 3" /></label>
              <label class="field">Password <input type="password" name="password" minlength="8" required /></label>
              <button class="btn btn-primary" type="submit">Create Account & Verify Email</button>
            </form>
          ` : `
            <form id="forgot-form" class="form-grid" style="grid-template-columns:1fr">
              <label class="field">Registered Email <input type="email" name="email" required /></label>
              <label class="field">New Password <input type="password" name="newPassword" minlength="8" required /></label>
              <button class="btn btn-primary" type="submit">Reset Password</button>
            </form>
          `}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-auth-tab]').forEach(btn => {
      btn.addEventListener('click', () => { state.authView = btn.dataset.authTab; render(); });
    });

    const demoBtn = document.getElementById('demo-login-btn');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => {
        state.email = DEMO_ACCOUNT.email;
        localStorage.setItem(STORAGE_KEYS.session, state.email);
        toast('Signed in to demo student account');
        render();
      });
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(loginForm);
        const email = String(fd.get('email')).trim().toLowerCase();
        const hash = btoa(String(fd.get('password')));
        const found = loadAccounts().find(a => a.email === email && a.passwordHash === hash);
        if (!found) return toast('Invalid email or password');
        state.email = found.email;
        localStorage.setItem(STORAGE_KEYS.session, found.email);
        toast(`Welcome back, ${found.profile.name}`);
        render();
      });
    }

    const regForm = document.getElementById('register-form');
    if (regForm) {
      regForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(regForm);
        const email = String(fd.get('email')).trim().toLowerCase();
        const accountsList = loadAccounts();
        if (accountsList.some(a => a.email === email)) return toast('Account already exists');
        const newAcc = {
          email,
          passwordHash: btoa(String(fd.get('password'))),
          verified: true,
          profile: {
            ...DEMO_ACCOUNT.profile,
            name: String(fd.get('name')).trim(),
            institution: String(fd.get('institution') || '').trim(),
            course: String(fd.get('course') || '').trim()
          }
        };
        accountsList.push(newAcc);
        localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accountsList));
        localStorage.setItem(STORAGE_KEYS.dataPrefix + email, JSON.stringify(seedUserData()));
        state.email = email;
        localStorage.setItem(STORAGE_KEYS.session, email);
        toast('Account created & verified');
        render();
      });
    }

    const forgotForm = document.getElementById('forgot-form');
    if (forgotForm) {
      forgotForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(forgotForm);
        const email = String(fd.get('email')).trim().toLowerCase();
        const accountsList = loadAccounts();
        const acc = accountsList.find(a => a.email === email);
        if (!acc) return toast('No account found for that email');
        acc.passwordHash = btoa(String(fd.get('newPassword')));
        localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accountsList));
        state.authView = 'login';
        toast('Password updated');
        render();
      });
    }
  }

  function subjectName(data, id) {
    return (data.subjects || []).find(s => s.id === id)?.name || 'General';
  }

  function subjectColor(data, id) {
    return (data.subjects || []).find(s => s.id === id)?.color || '#4f46e5';
  }

  function renderApp() {
    const accounts = loadAccounts();
    const account = accounts.find(a => a.email === state.email) || DEMO_ACCOUNT;
    const data = getUserData();
    applyTheme(data);
    const m = computeMetrics(data);
    const unreadNotifs = (data.notifications || []).filter(n => !n.read).length;
    const root = document.getElementById('app-root');

    root.innerHTML = `
      <div class="app-shell">
        <aside class="sidebar">
          <div class="brand">
            <div class="brand-mark">ST</div>
            <div>
              <div class="brand-title" style="font-size:16px;font-weight:800">STUDY TRACKER</div>
              <div class="brand-sub">Lvl ${m.level} • ${m.xp} XP</div>
            </div>
          </div>
          <nav class="nav-list">
            ${NAV_ITEMS.map(item => `
              <button class="nav-btn ${state.route === item.id ? 'active' : ''}" data-nav="${item.id}">
                <span>${item.label}</span>
                ${item.id === 'tasks' && m.tasksPending ? `<span class="badge">${m.tasksPending}</span>` : ''}
              </button>
            `).join('')}
          </nav>
          <div class="card" style="padding:12px;margin-top:auto">
            <div style="font-weight:700;font-size:13px">${esc(account.profile.name)}</div>
            <div class="muted">${esc(account.profile.course || 'Student')}</div>
            <button class="btn btn-sm" style="margin-top:8px;width:100%" id="logout-btn">Sign Out</button>
          </div>
        </aside>

        <div class="main-wrap">
          <header class="topbar">
            <input id="global-search" class="search-box" type="search" placeholder="Global search: tasks, notes, subjects, sessions..." value="${esc(state.search)}" />
            <button class="btn btn-sm btn-primary" data-nav="timer">+ Focus Session</button>
            <button class="btn btn-sm" id="focus-toggle-btn">${state.focusMode ? 'Exit Focus' : 'Focus Mode'}</button>
            <button class="btn btn-sm" id="theme-toggle-btn">${data.settings.theme === 'dark' ? 'Light' : 'Dark'}</button>
            <button class="btn btn-sm" data-nav="settings">Alerts (${unreadNotifs})</button>
          </header>

          <main class="main-view" id="main-view">
            ${state.search.trim() ? renderSearchResults(data) : renderRoute(data, account, m)}
          </main>
        </div>
      </div>

      <nav class="mobile-nav">
        <button data-nav="dashboard">Home</button>
        <button data-nav="subjects">Subjects</button>
        <button data-nav="timer">Timer</button>
        <button data-nav="tasks">Tasks</button>
        <button data-nav="ai">AI</button>
      </nav>
    `;

    bindAppEvents(data);
  }

  function renderSearchResults(data) {
    const q = state.search.trim().toLowerCase();
    const tasks = (data.tasks || []).filter(t => t.title.toLowerCase().includes(q));
    const notes = (data.notes || []).filter(n => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q));
    const subjects = (data.subjects || []).filter(s => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q));
    const sessions = (data.sessions || []).filter(s => (s.topic || '').toLowerCase().includes(q));
    return `
      <div class="card">
        <div class="card-head"><h2>Search Results for "${esc(state.search)}"</h2><button class="btn btn-sm" id="clear-search-btn">Clear</button></div>
        <div class="grid-2">
          <div><h3>Subjects (${subjects.length})</h3>${subjects.map(s => `<div class="muted">${esc(s.code)} — ${esc(s.name)}</div>`).join('') || '<div class="muted">None</div>'}</div>
          <div><h3>Tasks (${tasks.length})</h3>${tasks.map(t => `<div class="muted">${esc(t.title)} (${esc(t.status)})</div>`).join('') || '<div class="muted">None</div>'}</div>
          <div><h3>Notes (${notes.length})</h3>${notes.map(n => `<div class="muted">${esc(n.title)}</div>`).join('') || '<div class="muted">None</div>'}</div>
          <div><h3>Sessions (${sessions.length})</h3>${sessions.map(s => `<div class="muted">${esc(s.date)} — ${esc(s.topic)} (${s.durationMins}m)</div>`).join('') || '<div class="muted">None</div>'}</div>
        </div>
      </div>
    `;
  }

  function renderRoute(data, account, m) {
    switch (state.route) {
      case 'dashboard': return renderDashboard(data, account, m);
      case 'subjects': return renderSubjects(data);
      case 'timer': return renderTimer(data);
      case 'history': return renderHistory(data);
      case 'tasks': return renderTasks(data);
      case 'planner': return renderPlanner(data);
      case 'calendar': return renderCalendar(data);
      case 'exams': return renderExams(data);
      case 'notes': return renderNotes(data);
      case 'flashcards': return renderFlashcards(data);
      case 'habits': return renderHabits(data);
      case 'analytics': return renderAnalytics(data, m);
      case 'ai': return renderAI(data);
      case 'achievements': return renderAchievements(data, m);
      case 'settings': return renderSettings(data, account);
      default: return renderDashboard(data, account, m);
    }
  }

  function renderDashboard(data, account, m) {
    const target = Number(account.profile.dailyTargetMins || 180);
    const goalPct = Math.min(100, Math.round((m.todayMins / Math.max(1, target)) * 100));
    const dayName = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
    const quotes = [
      'Consistency compounds faster than cramming.',
      'Small focused blocks protect your exam week.',
      'Review what you struggled with before starting something new.'
    ];
    const quote = quotes[new Date().getDate() % quotes.length];

    return `
      <div class="card">
        <div class="card-head">
          <div>
            <h1>Good ${new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, ${esc(account.profile.name)}</h1>
            <div class="muted">${esc(dayName)} • Daily Goal: ${target} mins • Productivity Score: ${m.productivityScore}/100</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" data-nav="timer">Start Timer</button>
            <button class="btn" data-nav="tasks">Add Task</button>
          </div>
        </div>
        ${data.widgets?.quote !== false ? `<div class="badge badge-emerald">"${quote}"</div>` : ''}
        <div class="progress"><div style="width:${goalPct}%"></div></div>
      </div>

      ${data.widgets?.summary !== false ? `
      <div class="grid-4">
        <div class="card"><div class="muted">Today's Study</div><div class="kpi-val">${m.todayMins}m</div><div class="muted">${goalPct}% of daily target</div></div>
        <div class="card"><div class="muted">Weekly / Monthly</div><div class="kpi-val">${(m.weekMins / 60).toFixed(1)}h</div><div class="muted">${(m.monthMins / 60).toFixed(1)}h this month</div></div>
        <div class="card"><div class="muted">Study Streak</div><div class="kpi-val">${m.streak} days</div><div class="muted">Lvl ${m.level} • ${m.xp} XP</div></div>
        <div class="card"><div class="muted">Tasks Completed</div><div class="kpi-val">${m.tasksDone}</div><div class="muted">${m.tasksPending} pending</div></div>
      </div>` : ''}

      <div class="grid-2">
        ${data.widgets?.subjects !== false ? `
        <div class="card">
          <div class="card-head"><h3>Subject Progress</h3><button class="btn btn-sm" data-nav="subjects">Manage</button></div>
          ${(data.subjects || []).map(s => {
            const pct = Math.round((Number(s.chaptersDone || 0) / Math.max(1, Number(s.chaptersTotal || 1))) * 100);
            return `<div style="margin-bottom:12px">
              <div style="display:flex;justify-content:space-between;font-size:13.5px"><strong>${esc(s.name)}</strong><span>${pct}% (${s.chaptersDone}/${s.chaptersTotal} ch)</span></div>
              <div class="progress"><div style="width:${pct}%;background:${esc(s.color)}"></div></div>
            </div>`;
          }).join('')}
        </div>` : ''}

        ${data.widgets?.exams !== false ? `
        <div class="card">
          <div class="card-head"><h3>Upcoming Exams</h3><button class="btn btn-sm" data-nav="exams">All Exams</button></div>
          ${(data.exams || []).slice().sort((a, b) => a.date.localeCompare(b.date)).map(e => {
            const days = Math.ceil((new Date(e.date) - new Date(todayStr())) / 86400000);
            return `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">
              <div><strong>${esc(subjectName(data, e.subjectId))}</strong><div class="muted">${esc(e.date)} • ${esc(e.location || 'TBA')}</div></div>
              <span class="badge ${days <= 7 ? 'badge-danger' : 'badge-warn'}">${days}d left</span>
            </div>`;
          }).join('')}
        </div>` : ''}
      </div>
    `;
  }

  function renderSubjects(data) {
    return `
      <div class="card">
        <div class="card-head"><h2>My Subjects</h2></div>
        <form id="subject-form" class="form-grid">
          <label class="field">Name <input name="name" required placeholder="Computer Networks" /></label>
          <label class="field">Code <input name="code" required placeholder="CS305" /></label>
          <label class="field">Credits <input type="number" name="credits" value="3" min="1" max="10" /></label>
          <label class="field">Teacher <input name="teacher" placeholder="Dr. Verma" /></label>
          <label class="field">Priority <select name="priority"><option>Low</option><option selected>Medium</option><option>High</option><option>Urgent</option></select></label>
          <label class="field">Chapters Done <input type="number" name="chaptersDone" value="0" min="0" /></label>
          <label class="field">Total Chapters <input type="number" name="chaptersTotal" value="10" min="1" /></label>
          <label class="field">Color <input type="color" name="color" value="#4f46e5" /></label>
          <div class="field" style="justify-content:flex-end"><button class="btn btn-primary" type="submit">Add Subject</button></div>
        </form>
      </div>
      <div class="grid-3">
        ${(data.subjects || []).map(s => {
          const pct = Math.round((Number(s.chaptersDone || 0) / Math.max(1, Number(s.chaptersTotal || 1))) * 100);
          const mins = (data.sessions || []).filter(ss => ss.subjectId === s.id).reduce((a, b) => a + Number(b.durationMins || 0), 0);
          return `<div class="card">
            <div class="card-head"><div><span class="badge" style="background:${esc(s.color)}22;color:${esc(s.color)}">${esc(s.code)}</span><h3 style="margin-top:6px">${esc(s.name)}</h3></div><span class="badge">${esc(s.priority)}</span></div>
            <div class="muted">${esc(s.teacher || 'Instructor TBA')} • ${(mins / 60).toFixed(1)}h logged</div>
            <div class="progress"><div style="width:${pct}%;background:${esc(s.color)}"></div></div>
            <div style="display:flex;gap:8px;margin-top:12px">
              <button class="btn btn-sm btn-emerald" data-inc-ch="${s.id}">+1 Chapter</button>
              <button class="btn btn-sm btn-danger" data-del-sub="${s.id}">Delete</button>
            </div>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  function renderTimer(data) {
    const t = state.timer;
    const mins = String(Math.floor(t.seconds / 60)).padStart(2, '0');
    const secs = String(t.seconds % 60).padStart(2, '0');
    const r = 88;
    const c = 2 * Math.PI * r;
    const ratio = t.mode === 'stopwatch' ? 0.65 : Math.max(0, Math.min(1, t.seconds / Math.max(1, t.total)));
    const offset = c * (1 - ratio);

    return `
      <div class="grid-2">
        <div class="card timer-center">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${['pomodoro', 'countdown', 'stopwatch', 'short_break', 'long_break'].map(mode => `
              <button class="btn btn-sm ${t.mode === mode ? 'btn-primary' : ''}" data-timer-mode="${mode}">${mode.replace('_', ' ')}</button>
            `).join('')}
          </div>
          <svg class="timer-ring" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="12" />
            <circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--emerald)" stroke-width="12" stroke-dasharray="${c}" stroke-dashoffset="${offset}" stroke-linecap="round" />
          </svg>
          <div class="timer-text">${mins}:${secs}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
            <button class="btn btn-primary" id="timer-start-btn">${t.running ? 'Pause' : 'Start'}</button>
            <button class="btn" id="timer-reset-btn">Reset</button>
            <button class="btn btn-emerald" id="timer-log-btn">Complete & Record</button>
          </div>
        </div>
        <div class="card">
          <h3>Session Details</h3>
          <div class="form-grid" style="grid-template-columns:1fr;margin-top:10px">
            <label class="field">Subject
              <select id="timer-subject">
                ${(data.subjects || []).map(s => `<option value="${s.id}" ${t.subjectId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
              </select>
            </label>
            <label class="field">Topic <input id="timer-topic" value="${esc(t.topic)}" placeholder="What are you studying?" /></label>
            <label class="field">Session Notes <textarea id="timer-notes" rows="3">${esc(t.notes)}</textarea></label>
          </div>
        </div>
      </div>
    `;
  }

  function renderHistory(data) {
    const rows = (data.sessions || []).filter(s => state.subjectFilter === 'ALL' || s.subjectId === state.subjectFilter);
    return `
      <div class="card">
        <div class="card-head">
          <h2>Study Session History (${rows.length})</h2>
          <select id="history-subject-filter" class="search-box" style="max-width:240px">
            <option value="ALL">All Subjects</option>
            ${(data.subjects || []).map(s => `<option value="${s.id}" ${state.subjectFilter === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Subject</th><th>Topic</th><th>Type</th><th>Duration</th><th>Rating</th><th>Action</th></tr></thead>
            <tbody>
              ${rows.map(s => `<tr>
                <td>${esc(s.date)}</td>
                <td>${esc(subjectName(data, s.subjectId))}</td>
                <td>${esc(s.topic || 'Focus Session')}</td>
                <td><span class="badge">${esc(s.type)}</span></td>
                <td>${Number(s.durationMins)} min</td>
                <td>${'★'.repeat(Number(s.rating || 4))}</td>
                <td><button class="btn btn-sm btn-danger" data-del-session="${s.id}">Delete</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderTasks(data) {
    const tasks = data.tasks || [];
    const today = todayStr();
    const filtered = tasks.filter(t => {
      if (state.taskView === 'today') return t.dueDate === today;
      if (state.taskView === 'overdue') return t.status !== 'done' && t.dueDate < today;
      if (state.taskView === 'completed') return t.status === 'done';
      return true;
    });

    return `
      <div class="card">
        <div class="card-head"><h2>Tasks & Assignments</h2></div>
        <form id="task-form" class="form-grid">
          <label class="field">Title <input name="title" required placeholder="Solve 5 DP problems" /></label>
          <label class="field">Subject <select name="subjectId">${(data.subjects || []).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
          <label class="field">Category <select name="category"><option>Homework</option><option>Assignments</option><option>Projects</option><option>Revision</option></select></label>
          <label class="field">Priority <select name="priority"><option>Low</option><option selected>Medium</option><option>High</option><option>Urgent</option></select></label>
          <label class="field">Due Date <input type="date" name="dueDate" value="${today}" /></label>
          <div class="field" style="justify-content:flex-end"><button class="btn btn-primary" type="submit">Add Task</button></div>
        </form>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${['all', 'today', 'overdue', 'completed', 'kanban'].map(v => `
          <button class="btn btn-sm ${state.taskView === v ? 'btn-primary' : ''}" data-task-view="${v}">${v.toUpperCase()}</button>
        `).join('')}
      </div>

      ${state.taskView === 'kanban' ? `
        <div class="kanban">
          ${['todo', 'in_progress', 'done'].map(col => `
            <div class="kanban-col">
              <strong>${col.replace('_', ' ').toUpperCase()}</strong>
              ${tasks.filter(t => t.status === col).map(t => `
                <div class="card" style="padding:12px">
                  <div style="font-weight:700">${esc(t.title)}</div>
                  <div class="muted">${esc(subjectName(data, t.subjectId))} • ${esc(t.dueDate)}</div>
                  <div style="display:flex;gap:6px;margin-top:8px">
                    <button class="btn btn-sm" data-cycle-task="${t.id}">Next Status</button>
                    <button class="btn btn-sm btn-danger" data-del-task="${t.id}">Delete</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>Done</th><th>Task</th><th>Subject</th><th>Priority</th><th>Due</th><th>Action</th></tr></thead>
          <tbody>
            ${filtered.map(t => `<tr>
              <td><input type="checkbox" data-toggle-task="${t.id}" ${t.status === 'done' ? 'checked' : ''} /></td>
              <td style="${t.status === 'done' ? 'text-decoration:line-through;opacity:.65' : ''}">${esc(t.title)}</td>
              <td>${esc(subjectName(data, t.subjectId))}</td>
              <td><span class="badge ${t.priority === 'Urgent' ? 'badge-danger' : ''}">${esc(t.priority)}</span></td>
              <td>${esc(t.dueDate)}</td>
              <td><button class="btn btn-sm btn-danger" data-del-task="${t.id}">Delete</button></td>
            </tr>`).join('')}
          </tbody>
        </table></div></div>
      `}
    `;
  }

  function renderPlanner(data) {
    return `
      <div class="card">
        <div class="card-head"><h2>Study Planner & Weekly Timetable</h2><button class="btn btn-sm btn-emerald" id="auto-plan-btn">Smart Suggest Slots</button></div>
        <form id="schedule-form" class="form-grid">
          <label class="field">Day <select name="day"><option>Mon</option><option>Tue</option><option>Wed</option><option>Thu</option><option>Fri</option><option>Sat</option><option>Sun</option></select></label>
          <label class="field">Time <input type="time" name="time" value="18:00" /></label>
          <label class="field">Duration (min) <input type="number" name="durationMins" value="60" min="15" step="15" /></label>
          <label class="field">Subject <select name="subjectId">${(data.subjects || []).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
          <label class="field">Title <input name="title" required placeholder="Chapter Revision" /></label>
          <div class="field" style="justify-content:flex-end"><button class="btn btn-primary" type="submit">Add Slot</button></div>
        </form>
      </div>
      <div class="grid-3">
        ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
          const slots = (data.schedule || []).filter(s => s.day === day);
          return `<div class="card"><h3>${day}</h3>${slots.map(s => `<div style="margin-top:8px;padding:8px;border-radius:10px;background:var(--surface-2)"><strong>${esc(s.time)}</strong> • ${esc(s.title)}<div class="muted">${esc(subjectName(data, s.subjectId))} (${s.durationMins}m)</div></div>`).join('') || '<div class="muted" style="margin-top:8px">No blocks</div>'}</div>`;
        }).join('')}
      </div>
    `;
  }

  function renderCalendar(data) {
    const events = [
      ...(data.exams || []).map(e => ({ date: e.date, label: `Exam: ${subjectName(data, e.subjectId)}`, color: '#ef4444' })),
      ...(data.tasks || []).map(t => ({ date: t.dueDate, label: `Task: ${t.title}`, color: '#4f46e5' })),
      ...(data.sessions || []).map(s => ({ date: s.date, label: `Session: ${s.topic || subjectName(data, s.subjectId)} (${s.durationMins}m)`, color: '#10b981' }))
    ].sort((a, b) => a.date.localeCompare(b.date));

    return `<div class="card"><h2>Academic Calendar Timeline</h2><div style="margin-top:12px;display:flex;flex-direction:column;gap:8px">${events.map(ev => `<div style="display:flex;gap:10px;align-items:center;padding:8px;border-radius:10px;background:var(--bg)"><span style="width:10px;height:10px;border-radius:50%;background:${ev.color}"></span><strong>${esc(ev.date)}</strong><span>${esc(ev.label)}</span></div>`).join('')}</div></div>`;
  }

  function renderExams(data) {
    return `
      <div class="card">
        <h2>Examinations</h2>
        <form id="exam-form" class="form-grid" style="margin-top:12px">
          <label class="field">Subject <select name="subjectId">${(data.subjects || []).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
          <label class="field">Date <input type="date" name="date" required value="${daysAheadStr(14)}" /></label>
          <label class="field">Time <input type="time" name="time" value="09:30" /></label>
          <label class="field">Location <input name="location" placeholder="Hall C-102" /></label>
          <label class="field">Max Marks <input type="number" name="maxMarks" value="100" /></label>
          <div class="field" style="justify-content:flex-end"><button class="btn btn-primary" type="submit">Add Exam</button></div>
        </form>
      </div>
      <div class="grid-2">
        ${(data.exams || []).map(e => {
          const days = Math.ceil((new Date(e.date) - new Date(todayStr())) / 86400000);
          return `<div class="card"><div class="card-head"><h3>${esc(subjectName(data, e.subjectId))}</h3><span class="badge">${days} days left</span></div><div class="muted">${esc(e.date)} at ${esc(e.time)} • ${esc(e.location)}</div><div class="progress"><div style="width:${e.prepPct || 0}%"></div></div><div class="muted" style="margin-top:6px">Prep: ${e.prepPct || 0}% • Max Marks: ${e.maxMarks}</div></div>`;
        }).join('')}
      </div>
    `;
  }

  function renderNotes(data) {
    return `
      <div class="card">
        <h2>Notes & Study Materials</h2>
        <form id="note-form" class="form-grid" style="margin-top:12px">
          <label class="field">Title <input name="title" required placeholder="Lecture 4 Summary" /></label>
          <label class="field">Subject <select name="subjectId">${(data.subjects || []).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
          <label class="field">Folder <select name="folder"><option>Lecture Notes</option><option>Revision Notes</option><option>Exam Preparation</option><option>Important Questions</option></select></label>
          <label class="field" style="grid-column:1/-1">Content <textarea name="body" rows="3" required></textarea></label>
          <div class="field"><button class="btn btn-primary" type="submit">Save Note</button></div>
        </form>
      </div>
      <div class="grid-3">
        ${(data.notes || []).map(n => `<div class="card"><div class="card-head"><h3>${esc(n.title)}</h3><span class="badge">${esc(n.folder)}</span></div><div class="muted" style="margin-bottom:8px">${esc(subjectName(data, n.subjectId))}</div><pre style="white-space:pre-wrap;font-size:13px">${esc(n.body)}</pre></div>`).join('')}
      </div>
    `;
  }

  function renderFlashcards(data) {
    const cards = data.flashcards || [];
    const card = cards[state.flashIndex % Math.max(1, cards.length)];
    return `
      <div class="grid-2">
        <div class="card">
          <div class="card-head"><h2>Flashcards</h2><span class="badge">${cards.length ? (state.flashIndex % cards.length) + 1 : 0} / ${cards.length}</span></div>
          ${card ? `
            <div class="flashcard" id="flip-card">
              <span class="badge">${state.flashFlipped ? 'ANSWER' : 'QUESTION'} • ${esc(subjectName(data, card.subjectId))}</span>
              <div style="font-size:18px;font-weight:700">${esc(state.flashFlipped ? card.back : card.front)}</div>
              <div class="muted">Click card to flip</div>
            </div>
            <div style="display:flex;gap:8px;margin-top:12px">
              <button class="btn btn-sm" id="prev-flash">Prev</button>
              <button class="btn btn-sm btn-emerald" id="know-flash">Known</button>
              <button class="btn btn-sm btn-danger" id="hard-flash">Difficult</button>
              <button class="btn btn-sm" id="next-flash">Next</button>
            </div>
          ` : '<div class="muted">No flashcards yet.</div>'}
        </div>
        <div class="card">
          <h3>Create Flashcard</h3>
          <form id="flash-form" class="form-grid" style="grid-template-columns:1fr;margin-top:10px">
            <label class="field">Subject <select name="subjectId">${(data.subjects || []).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
            <label class="field">Front <input name="front" required /></label>
            <label class="field">Back <input name="back" required /></label>
            <button class="btn btn-primary" type="submit">Add Flashcard</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderHabits(data) {
    const today = todayStr();
    return `
      <div class="card">
        <h2>Goals & Habits</h2>
        <form id="habit-form" class="form-grid" style="margin-top:12px">
          <label class="field">Habit Name <input name="name" required placeholder="Read 20 pages" /></label>
          <div class="field" style="justify-content:flex-end"><button class="btn btn-primary" type="submit">Add Habit</button></div>
        </form>
      </div>
      <div class="grid-2">
        ${(data.habits || []).map(h => {
          const doneToday = (h.logs || []).includes(today);
          return `<div class="card"><div class="card-head"><h3>${esc(h.name)}</h3><span class="badge badge-emerald">${h.streak || 0}d streak</span></div><button class="btn btn-sm ${doneToday ? 'btn-emerald' : 'btn-primary'}" data-check-habit="${h.id}">${doneToday ? 'Checked In Today' : 'Check In Today'}</button></div>`;
        }).join('')}
      </div>
    `;
  }

  function renderAnalytics(data, m) {
    const bySub = (data.subjects || []).map(s => {
      const mins = (data.sessions || []).filter(ss => ss.subjectId === s.id).reduce((a, b) => a + Number(b.durationMins || 0), 0);
      return { name: s.name, mins, color: s.color };
    });
    const maxMins = Math.max(1, ...bySub.map(x => x.mins));

    return `
      <div class="card">
        <div class="card-head"><h2>Analytics & Reports</h2><div style="display:flex;gap:8px"><button class="btn btn-sm btn-emerald" id="export-csv-btn">Export CSV</button><button class="btn btn-sm" onclick="window.print()">Print / PDF</button></div></div>
        <div class="grid-4">
          <div class="card"><div class="muted">Total Study Time</div><div class="kpi-val">${(m.totalMins / 60).toFixed(1)}h</div></div>
          <div class="card"><div class="muted">Weekly Study</div><div class="kpi-val">${(m.weekMins / 60).toFixed(1)}h</div></div>
          <div class="card"><div class="muted">Task Completion</div><div class="kpi-val">${m.tasksDone}</div></div>
          <div class="card"><div class="muted">Productivity Score</div><div class="kpi-val">${m.productivityScore}%</div></div>
        </div>
        <div style="margin-top:18px">
          <h3>Subject-Wise Recorded Minutes</h3>
          ${bySub.map(x => `<div style="margin-top:10px"><div style="display:flex;justify-content:space-between;font-size:13px"><span>${esc(x.name)}</span><strong>${x.mins} min</strong></div><div class="progress"><div style="width:${Math.round((x.mins / maxMins) * 100)}%;background:${esc(x.color)}"></div></div></div>`).join('')}
        </div>
      </div>
    `;
  }

  function renderAI(data) {
    return `
      <div class="card">
        <h2>AI Study Assistant (Grounded in Your Recorded Data)</h2>
        <div style="display:flex;flex-direction:column;gap:10px;margin:14px 0">
          ${(data.aiHistory || []).map(msg => `<div class="card" style="padding:12px;background:${msg.role === 'user' ? 'var(--surface-2)' : 'var(--bg)'}"><strong>${msg.role === 'user' ? 'You' : 'Assistant'}:</strong><div style="margin-top:4px;white-space:pre-wrap">${esc(msg.text)}</div></div>`).join('')}
        </div>
        <form id="ai-form" style="display:flex;gap:8px">
          <input id="ai-input" class="search-box" style="max-width:none" placeholder="Ask for a revision plan, quiz, or study habit insight..." required />
          <button class="btn btn-primary" type="submit">Ask AI</button>
        </form>
      </div>
    `;
  }

  function renderAchievements(data, m) {
    const badges = [
      { title: 'First Study Session', unlocked: (data.sessions || []).length >= 1 },
      { title: '10 Hours Completed', unlocked: m.totalMins >= 600 },
      { title: '7-Day Study Streak', unlocked: m.streak >= 7 },
      { title: 'Task Finisher', unlocked: m.tasksDone >= 3 }
    ];
    return `<div class="grid-2">${badges.map(b => `<div class="card"><h3>${esc(b.title)}</h3><span class="badge ${b.unlocked ? 'badge-emerald' : ''}" style="margin-top:8px">${b.unlocked ? 'Unlocked' : 'Locked'}</span></div>`).join('')}</div>`;
  }

  function renderSettings(data, account) {
    return `
      <div class="grid-2">
        <div class="card">
          <h2>Profile & Academic Targets</h2>
          <form id="profile-form" class="form-grid" style="grid-template-columns:1fr;margin-top:10px">
            <label class="field">Full Name <input name="name" value="${esc(account.profile.name)}" /></label>
            <label class="field">Institution <input name="institution" value="${esc(account.profile.institution || '')}" /></label>
            <label class="field">Course <input name="course" value="${esc(account.profile.course || '')}" /></label>
            <label class="field">Daily Target (mins) <input type="number" name="dailyTargetMins" value="${Number(account.profile.dailyTargetMins || 180)}" /></label>
            <button class="btn btn-primary" type="submit">Save Profile</button>
          </form>
        </div>
        <div class="card">
          <h2>Appearance, Backup & Notifications</h2>
          <div class="form-grid" style="grid-template-columns:1fr;margin-top:10px">
            <label class="field">Theme <select id="set-theme"><option value="light" ${data.settings.theme === 'light' ? 'selected' : ''}>Light</option><option value="dark" ${data.settings.theme === 'dark' ? 'selected' : ''}>Dark</option></select></label>
            <label class="field">Accent <select id="set-accent"><option value="indigo" ${data.settings.accent === 'indigo' ? 'selected' : ''}>Indigo</option><option value="blue" ${data.settings.accent === 'blue' ? 'selected' : ''}>Blue</option><option value="purple" ${data.settings.accent === 'purple' ? 'selected' : ''}>Purple</option><option value="emerald" ${data.settings.accent === 'emerald' ? 'selected' : ''}>Emerald</option></select></label>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-sm" id="backup-json-btn">Backup JSON</button>
              <button class="btn btn-sm btn-emerald" id="mark-read-btn">Mark Alerts Read</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindAppEvents(data) {
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => { state.route = btn.dataset.nav; state.search = ''; render(); });
    });

    const searchInput = document.getElementById('global-search');
    if (searchInput) {
      searchInput.addEventListener('input', e => { state.search = e.target.value; render(); });
    }
    const clearSearch = document.getElementById('clear-search-btn');
    if (clearSearch) clearSearch.addEventListener('click', () => { state.search = ''; render(); });

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEYS.session);
        state.email = null;
        render();
      });
    }

    const focusBtn = document.getElementById('focus-toggle-btn');
    if (focusBtn) focusBtn.addEventListener('click', () => { state.focusMode = !state.focusMode; render(); });

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        data.settings.theme = data.settings.theme === 'dark' ? 'light' : 'dark';
        saveUserData(data);
        render();
      });
    }

    const subForm = document.getElementById('subject-form');
    if (subForm) {
      subForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(subForm);
        data.subjects.push({
          id: uid('sub'),
          name: String(fd.get('name')).trim(),
          code: String(fd.get('code')).trim(),
          credits: Number(fd.get('credits') || 3),
          teacher: String(fd.get('teacher') || '').trim(),
          priority: String(fd.get('priority') || 'Medium'),
          chaptersDone: Number(fd.get('chaptersDone') || 0),
          chaptersTotal: Math.max(1, Number(fd.get('chaptersTotal') || 10)),
          color: String(fd.get('color') || '#4f46e5')
        });
        saveUserData(data);
        toast('Subject added');
        render();
      });
    }

    document.querySelectorAll('[data-inc-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = data.subjects.find(x => x.id === btn.dataset.incCh);
        if (s && s.chaptersDone < s.chaptersTotal) { s.chaptersDone += 1; saveUserData(data); toast('Chapter completed'); render(); }
      });
    });

    document.querySelectorAll('[data-del-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        data.subjects = data.subjects.filter(x => x.id !== btn.dataset.delSub);
        saveUserData(data);
        toast('Subject removed');
        render();
      });
    });

    document.querySelectorAll('[data-timer-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.timerMode;
        const mins = mode === 'pomodoro' ? Number(data.settings.pomodoro || 25) : mode === 'short_break' ? Number(data.settings.shortBreak || 5) : mode === 'long_break' ? Number(data.settings.longBreak || 20) : mode === 'countdown' ? 45 : 0;
        clearInterval(state.timer.intervalId);
        state.timer = { ...state.timer, mode, total: mins * 60, seconds: mins * 60, running: false, intervalId: null };
        render();
      });
    });

    const startBtn = document.getElementById('timer-start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        if (state.timer.running) {
          clearInterval(state.timer.intervalId);
          state.timer.running = false;
          render();
          return;
        }
        state.timer.running = true;
        state.timer.startedAt = state.timer.startedAt || new Date();
        state.timer.intervalId = setInterval(() => {
          if (state.timer.mode === 'stopwatch') {
            state.timer.seconds += 1;
          } else if (state.timer.seconds > 0) {
            state.timer.seconds -= 1;
          } else {
            clearInterval(state.timer.intervalId);
            state.timer.running = false;
            playBeep();
            recordTimerSession(data);
          }
          if (state.route === 'timer') render();
        }, 1000);
        render();
      });
    }

    const resetBtn = document.getElementById('timer-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        clearInterval(state.timer.intervalId);
        state.timer.running = false;
        state.timer.seconds = state.timer.total;
        render();
      });
    }

    const logBtn = document.getElementById('timer-log-btn');
    if (logBtn) logBtn.addEventListener('click', () => recordTimerSession(data));

    const tSub = document.getElementById('timer-subject');
    const tTopic = document.getElementById('timer-topic');
    const tNotes = document.getElementById('timer-notes');
    if (tSub) tSub.addEventListener('change', e => { state.timer.subjectId = e.target.value; });
    if (tTopic) tTopic.addEventListener('input', e => { state.timer.topic = e.target.value; });
    if (tNotes) tNotes.addEventListener('input', e => { state.timer.notes = e.target.value; });

    const histFilter = document.getElementById('history-subject-filter');
    if (histFilter) histFilter.addEventListener('change', e => { state.subjectFilter = e.target.value; render(); });

    document.querySelectorAll('[data-del-session]').forEach(btn => {
      btn.addEventListener('click', () => {
        data.sessions = data.sessions.filter(s => s.id !== btn.dataset.delSession);
        saveUserData(data);
        toast('Session deleted');
        render();
      });
    });

    const taskForm = document.getElementById('task-form');
    if (taskForm) {
      taskForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(taskForm);
        data.tasks.push({
          id: uid('task'),
          title: String(fd.get('title')).trim(),
          subjectId: String(fd.get('subjectId')),
          category: String(fd.get('category')),
          priority: String(fd.get('priority')),
          dueDate: String(fd.get('dueDate') || todayStr()),
          status: 'todo',
          subtasks: []
        });
        saveUserData(data);
        toast('Task created');
        render();
      });
    }

    document.querySelectorAll('[data-task-view]').forEach(btn => {
      btn.addEventListener('click', () => { state.taskView = btn.dataset.taskView; render(); });
    });

    document.querySelectorAll('[data-toggle-task]').forEach(cb => {
      cb.addEventListener('change', () => {
        const t = data.tasks.find(x => x.id === cb.dataset.toggleTask);
        if (t) { t.status = cb.checked ? 'done' : 'todo'; saveUserData(data); toast('Task updated'); render(); }
      });
    });

    document.querySelectorAll('[data-cycle-task]').forEach(btn => {
      btn.addEventListener('click', () => {
        const order = ['todo', 'in_progress', 'done'];
        const t = data.tasks.find(x => x.id === btn.dataset.cycleTask);
        if (t) { t.status = order[(order.indexOf(t.status) + 1) % order.length]; saveUserData(data); render(); }
      });
    });

    document.querySelectorAll('[data-del-task]').forEach(btn => {
      btn.addEventListener('click', () => {
        data.tasks = data.tasks.filter(x => x.id !== btn.dataset.delTask);
        saveUserData(data);
        toast('Task deleted');
        render();
      });
    });

    const schedForm = document.getElementById('schedule-form');
    if (schedForm) {
      schedForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(schedForm);
        data.schedule.push({ id: uid('sc'), day: String(fd.get('day')), time: String(fd.get('time')), durationMins: Number(fd.get('durationMins') || 60), subjectId: String(fd.get('subjectId')), title: String(fd.get('title')).trim(), recurring: true });
        saveUserData(data);
        toast('Schedule block added');
        render();
      });
    }

    const autoPlanBtn = document.getElementById('auto-plan-btn');
    if (autoPlanBtn) {
      autoPlanBtn.addEventListener('click', () => {
        const days = ['Wed', 'Thu', 'Fri', 'Sat'];
        (data.subjects || []).slice(0, 3).forEach((s, i) => {
          data.schedule.push({ id: uid('sc'), day: days[i % days.length], time: '18:30', durationMins: 60, subjectId: s.id, title: `Priority Revision: ${s.code}`, recurring: false });
        });
        saveUserData(data);
        toast('Suggested study slots added');
        render();
      });
    }

    const examForm = document.getElementById('exam-form');
    if (examForm) {
      examForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(examForm);
        data.exams.push({ id: uid('ex'), subjectId: String(fd.get('subjectId')), date: String(fd.get('date')), time: String(fd.get('time')), location: String(fd.get('location') || 'TBA'), maxMarks: Number(fd.get('maxMarks') || 100), prepPct: 0 });
        saveUserData(data);
        toast('Exam scheduled');
        render();
      });
    }

    const noteForm = document.getElementById('note-form');
    if (noteForm) {
      noteForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(noteForm);
        data.notes.unshift({ id: uid('nt'), title: String(fd.get('title')).trim(), subjectId: String(fd.get('subjectId')), folder: String(fd.get('folder')), body: String(fd.get('body')).trim(), tags: [], pinned: false });
        saveUserData(data);
        toast('Note saved');
        render();
      });
    }

    const flipCard = document.getElementById('flip-card');
    if (flipCard) flipCard.addEventListener('click', () => { state.flashFlipped = !state.flashFlipped; render(); });
    const prevF = document.getElementById('prev-flash');
    const nextF = document.getElementById('next-flash');
    const knowF = document.getElementById('know-flash');
    const hardF = document.getElementById('hard-flash');
    if (prevF) prevF.addEventListener('click', () => { state.flashIndex = Math.max(0, state.flashIndex - 1); state.flashFlipped = false; render(); });
    if (nextF) nextF.addEventListener('click', () => { state.flashIndex += 1; state.flashFlipped = false; render(); });
    if (knowF) knowF.addEventListener('click', () => { const c = data.flashcards[state.flashIndex % data.flashcards.length]; if (c) c.status = 'known'; saveUserData(data); state.flashIndex += 1; state.flashFlipped = false; toast('Marked known'); render(); });
    if (hardF) hardF.addEventListener('click', () => { const c = data.flashcards[state.flashIndex % data.flashcards.length]; if (c) c.status = 'difficult'; saveUserData(data); state.flashIndex += 1; state.flashFlipped = false; toast('Marked difficult'); render(); });

    const flashForm = document.getElementById('flash-form');
    if (flashForm) {
      flashForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(flashForm);
        data.flashcards.push({ id: uid('fc'), subjectId: String(fd.get('subjectId')), front: String(fd.get('front')).trim(), back: String(fd.get('back')).trim(), status: 'learning' });
        saveUserData(data);
        toast('Flashcard added');
        render();
      });
    }

    const habitForm = document.getElementById('habit-form');
    if (habitForm) {
      habitForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(habitForm);
        data.habits.push({ id: uid('hb'), name: String(fd.get('name')).trim(), streak: 0, logs: [] });
        saveUserData(data);
        toast('Habit created');
        render();
      });
    }

    document.querySelectorAll('[data-check-habit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const h = data.habits.find(x => x.id === btn.dataset.checkHabit);
        const today = todayStr();
        if (h && !(h.logs || []).includes(today)) {
          h.logs.push(today);
          h.streak = Number(h.streak || 0) + 1;
          saveUserData(data);
          toast('Habit checked in');
          render();
        }
      });
    });

    const csvBtn = document.getElementById('export-csv-btn');
    if (csvBtn) {
      csvBtn.addEventListener('click', () => {
        const lines = ['Date,Subject,Topic,Type,DurationMins,Rating', ...(data.sessions || []).map(s => `${s.date},"${subjectName(data, s.subjectId)}","${(s.topic || '').replace(/"/g, '""')}",${s.type},${s.durationMins},${s.rating || 4}`)];
        const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `study-tracker-${todayStr()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        toast('CSV exported');
      });
    }

    const aiForm = document.getElementById('ai-form');
    if (aiForm) {
      aiForm.addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('ai-input');
        const prompt = input.value.trim();
        if (!prompt) return;
        const m = computeMetrics(data);
        const lowestSub = (data.subjects || []).slice().sort((a, b) => (a.chaptersDone / Math.max(1, a.chaptersTotal)) - (b.chaptersDone / Math.max(1, b.chaptersTotal)))[0];
        const reply = `[Grounded in your recorded data: ${m.totalMins} total mins, ${m.tasksPending} pending tasks]\n• Priority focus: ${lowestSub ? lowestSub.name : 'your subjects'} has the lowest chapter completion.\n• Suggested next step for "${prompt}": Break it into two 25-minute Pomodoro blocks, then test recall with 3 flashcards.`;
        data.aiHistory.push({ role: 'user', text: prompt }, { role: 'assistant', text: reply });
        saveUserData(data);
        render();
      });
    }

    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
      profileForm.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(profileForm);
        const accounts = loadAccounts();
        const acc = accounts.find(a => a.email === state.email);
        if (acc) {
          acc.profile.name = String(fd.get('name')).trim();
          acc.profile.institution = String(fd.get('institution')).trim();
          acc.profile.course = String(fd.get('course')).trim();
          acc.profile.dailyTargetMins = Math.max(15, Number(fd.get('dailyTargetMins') || 180));
          localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
          toast('Profile updated');
          render();
        }
      });
    }

    const setTheme = document.getElementById('set-theme');
    const setAccent = document.getElementById('set-accent');
    if (setTheme) setTheme.addEventListener('change', e => { data.settings.theme = e.target.value; saveUserData(data); render(); });
    if (setAccent) setAccent.addEventListener('change', e => { data.settings.accent = e.target.value; saveUserData(data); render(); });

    const backupBtn = document.getElementById('backup-json-btn');
    if (backupBtn) {
      backupBtn.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `study-tracker-backup-${todayStr()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        toast('Backup downloaded');
      });
    }

    const markReadBtn = document.getElementById('mark-read-btn');
    if (markReadBtn) {
      markReadBtn.addEventListener('click', () => {
        (data.notifications || []).forEach(n => { n.read = true; });
        saveUserData(data);
        toast('Notifications marked read');
        render();
      });
    }
  }

  function recordTimerSession(data) {
    clearInterval(state.timer.intervalId);
    const elapsedSecs = state.timer.mode === 'stopwatch' ? state.timer.seconds : Math.max(60, state.timer.total - state.timer.seconds);
    const durationMins = Math.max(1, Math.round(elapsedSecs / 60));
    data.sessions.unshift({
      id: uid('ss'),
      date: todayStr(),
      start: 'Focus',
      end: 'Done',
      durationMins,
      subjectId: state.timer.subjectId || (data.subjects[0]?.id || 's1'),
      topic: state.timer.topic || 'Focused Study Block',
      type: state.timer.mode,
      rating: 5,
      notes: state.timer.notes || ''
    });
    saveUserData(data);
    state.timer.running = false;
    state.timer.seconds = state.timer.total;
    state.timer.startedAt = null;
    toast(`Recorded ${durationMins} min study session`);
    render();
  }

  function render() {
    loadAccounts();
    if (!state.email) return renderAuth();
    renderApp();
  }

  render();
})();