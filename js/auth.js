/* ============================================================
   OmniSkill Center — Auth / Session Management
   Handles token storage, role checks, redirects.
   ============================================================ */

const Auth = {
  // ── Token storage ────────────────────────────────────────
  getToken()        { return localStorage.getItem('os_access_token'); },
  getRefreshToken() { return localStorage.getItem('os_refresh_token'); },
  getUser()         { return JSON.parse(localStorage.getItem('os_user') || 'null'); },

  setSession({ accessToken, refreshToken, user }) {
    if (accessToken)  localStorage.setItem('os_access_token', accessToken);
    if (refreshToken) localStorage.setItem('os_refresh_token', refreshToken);
    if (user)         localStorage.setItem('os_user', JSON.stringify(user));
  },

  clearSession() {
    ['os_access_token', 'os_refresh_token', 'os_user'].forEach(k => localStorage.removeItem(k));
  },

  isLoggedIn() { return !!this.getToken(); },

  // ── Route guards ─────────────────────────────────────────
  requireAuth(redirectTo = CONFIG.ROUTES.login) {
    if (!this.isLoggedIn()) {
      window.location.href = redirectTo;
      return false;
    }
    return true;
  },

  requireRole(role, redirectTo = CONFIG.ROUTES.login) {
    if (!this.isLoggedIn()) { window.location.href = redirectTo; return false; }
    const user = this.getUser();
    if (!user || user.role !== role) { window.location.href = this.getDashboardUrl(); return false; }
    return true;
  },

  requireAnyRole(roles = [], redirectTo = CONFIG.ROUTES.login) {
    if (!this.isLoggedIn()) { window.location.href = redirectTo; return false; }
    const user = this.getUser();
    if (!user || !roles.includes(user.role)) { window.location.href = this.getDashboardUrl(); return false; }
    return true;
  },

  // ── Redirect helpers ─────────────────────────────────────
  getDashboardUrl() {
    const user = this.getUser();
    if (!user) return CONFIG.ROUTES.login;
    if (user.role === 'ADMIN')   return CONFIG.ROUTES.adminDash;
    if (user.role === 'TEACHER') return CONFIG.ROUTES.teacherDash;
    return CONFIG.ROUTES.studentDash;
  },

  redirectToDashboard() {
    window.location.href = this.getDashboardUrl();
  },

  // ── Logout ───────────────────────────────────────────────
  async logout() {
    try {
      await API.post('/auth/logout', { refreshToken: this.getRefreshToken() });
    } catch (_) { /* ignore errors on logout */ }
    this.clearSession();
    window.location.href = CONFIG.ROUTES.login;
  },

  // ── Token refresh ─────────────────────────────────────────
  async tryRefresh() {
    const rt = this.getRefreshToken();
    if (!rt) return false;
    try {
      const data = await API.post('/auth/refresh', { refreshToken: rt });
      this.setSession({ accessToken: data.accessToken, refreshToken: data.refreshToken });
      return true;
    } catch (_) {
      this.clearSession();
      return false;
    }
  },
};
