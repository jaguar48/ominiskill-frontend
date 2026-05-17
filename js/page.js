/* ============================================================
   Page Bootstrap — matches prototype layout exactly:
   - Sidebar rendered into #app-nav
   - Main content uses .main-wrap > .page-topbar + .main-content
   ============================================================ */
const Page = {
  init({ title = '', role = null, roles = null } = {}) {
    if (roles)      { Auth.requireAnyRole(roles); }
    else if (role)  { Auth.requireRole(role);     }
    else            { Auth.requireAuth();          }

    Sidebar.render(title);

    if (title) document.title = `${title} — ${CONFIG.APP_NAME}`;
  },
};
