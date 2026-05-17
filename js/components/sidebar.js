/* ============================================================
   Sidebar — EXACT match to prototype Sidebar component
   Dark navy sidebar, sky active state, SVG icons
   Runtime base path detection for file:// compatibility
   ============================================================ */
const Sidebar = (() => {

  // Detect base path so links work whether served from / or opened as file
  function basePath() {
    const loc = window.location.pathname;
    // Count how many segments deep we are from the omniskill-frontend root
    // Normalize: find 'omniskill-frontend' or just count depth from index/login
    const parts = loc.replace(/\\/g,'/').split('/').filter(Boolean);
    // Find root: if page is /pages/student/dashboard.html → 2 levels deep → ../../
    // If page is /login.html → 0 levels → ./
    // Heuristic: find 'pages' or 'kids' in path
    const pagesIdx = parts.indexOf('pages');
    const kidsIdx = parts.indexOf('kids');
    if (pagesIdx !== -1) {
      // pages/student/x.html = 2 levels deep
      const depth = parts.length - pagesIdx;
      return '../'.repeat(depth);
    }
    if (kidsIdx !== -1) {
      return '../';
    }
    return './';
  }

  const ICONS = {
    home:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    globe:  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>`,
    cal:    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    video:  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
    game:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="11" x2="15" y2="11" stroke-width="3"/><line x1="18" y1="13" x2="18" y2="13" stroke-width="3"/><rect x="2" y="6" width="20" height="12" rx="6"/></svg>`,
    quiz:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    chart:  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    trophy: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4H17L19 9C19 12.31 15.87 15 12 15S5 12.31 5 9L7 4Z"/><path d="M5 9H3a1 1 0 01-1-1V7a1 1 0 011-1h2M19 9h2a1 1 0 001-1V7a1 1 0 00-1-1h-2"/><polyline points="8 21 12 21 16 21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    bell:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
    user:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    users:  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`,
    book:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
    dollar: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`,
    folder: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>`,
    check:  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 15.01 9 12.01"/></svg>`,
    cog:    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  };

  // Nav items — paths relative to root, resolved at runtime
  const NAV_DEFS = {
    STUDENT: [
      {path:'pages/student/dashboard.html',   icon:'home',   label:'Dashboard'},
      {path:'pages/student/courses.html',      icon:'globe',  label:'English Skills'},
      {path:'pages/student/schedule.html',     icon:'cal',    label:'My Schedule'},
      {path:'pages/student/live-lesson.html',  icon:'video',  label:'Live Lesson'},
      {path:'pages/student/game-center.html',  icon:'game',   label:'Game Center'},
      {path:'pages/student/quiz.html',         icon:'quiz',   label:'Quiz'},
      {path:'pages/student/progress.html',     icon:'chart',  label:'Progress'},
      {path:'pages/student/leaderboard.html',  icon:'trophy', label:'Leaderboard'},
      {path:'pages/student/notifications.html',icon:'bell',   label:'Notifications'},
      {path:'pages/student/profile.html',      icon:'user',   label:'Profile'},
    ],
    TEACHER: [
      {path:'pages/teacher/dashboard.html',    icon:'home',   label:'Dashboard'},
      {path:'pages/teacher/schedule.html',     icon:'cal',    label:'Schedule'},
      {path:'pages/teacher/courses.html',      icon:'book',   label:'My Courses'},
      {path:'pages/teacher/students.html',     icon:'users',  label:'My Students'},
      {path:'pages/teacher/live-lesson.html',  icon:'video',  label:'Live Lesson'},
      {path:'pages/teacher/materials.html',    icon:'folder', label:'Materials'},
      {path:'pages/teacher/earnings.html',     icon:'dollar', label:'Earnings'},
      {path:'pages/teacher/profile.html',      icon:'user',   label:'Profile'},
      {path:'pages/teacher/verification.html',   icon:'check',  label:'Verification'},
    ],
    ADMIN: [
      {path:'pages/admin/dashboard.html',      icon:'home',   label:'Dashboard'},
      {path:'pages/admin/users.html',          icon:'users',  label:'Users'},
      {path:'pages/admin/teachers.html',       icon:'globe',  label:'Teachers'},
      {path:'pages/admin/courses.html',        icon:'book',   label:'Courses'},
      {path:'pages/admin/analytics.html',      icon:'dollar', label:'Revenue'},
      {path:'pages/admin/analytics.html',      icon:'cog',    label:'Settings'},
    ],
  };

  const ROLE_COLORS = {STUDENT:'var(--blue)', TEACHER:'var(--green)', ADMIN:'var(--purple)'};

  function render(activeLabel) {
    const user = Auth.getUser();
    if (!user) return;
    const bp = basePath();
    const items = NAV_DEFS[user.role] || NAV_DEFS.STUDENT;
    const name  = `${user.firstName||''} ${user.lastName||''}`.trim();
    const init  = (name.charAt(0)||'U').toUpperCase();
    const roleColor = ROLE_COLORS[user.role] || 'var(--blue)';

    const html = `
      <aside class="sidebar" id="sidebar">
        <!-- Logo — exact: width:32, radius:9, gradient(135deg,blue,sky), Nunito 900 16px white, sky span -->
        <div class="sidebar-logo">
          <div class="sidebar-logo-icon">⚡</div>
          <span class="sidebar-logo-text">Omni<span>Skill</span></span>
        </div>

        ${items.map(item => {
          const isActive = activeLabel === item.label;
          const ic = isActive ? 'var(--sky)' : 'rgba(255,255,255,.4)';
          return `<a href="${bp}${item.path}" class="nav-item ${isActive?'active':''}" style="text-decoration:none">
            <span class="nav-icon" style="color:${ic}">${ICONS[item.icon]||''}</span>
            <span>${item.label}</span>
          </a>`;
        }).join('')}

        <div class="sidebar-footer">
          <div class="sidebar-user">
            <div style="width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,${roleColor},${roleColor}cc);display:flex;align-items:center;justify-content:center;color:#fff;font-family:var(--font-head);font-weight:800;font-size:13px;flex-shrink:0">${init}</div>
            <div style="overflow:hidden;flex:1">
              <div class="sidebar-user-name">${name}</div>
              <div class="sidebar-user-role">${(user.role||'').toLowerCase()}</div>
            </div>
          </div>
          <button class="sidebar-logout" onclick="Auth.logout()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Logout
          </button>
        </div>
      </aside>

      <header class="topbar">
        <span class="topbar-logo">Omni<span>Skill</span></span>
        <button class="topbar-menu" onclick="Sidebar.toggle()">☰</button>
      </header>
      <div class="sidebar-overlay" id="sidebar-overlay" onclick="Sidebar.close()"></div>
    `;

    const root = document.getElementById('app-nav');
    if (root) root.innerHTML = html;
  }

  function toggle() {
    document.getElementById('sidebar')?.classList.toggle('open');
    document.getElementById('sidebar-overlay')?.classList.toggle('open');
  }
  function close() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebar-overlay')?.classList.remove('open');
  }

  return { render, toggle, close };
})();