/* ============================================================
   OmniSkill Center — App Configuration
   Change API_BASE here → updates all API calls everywhere.
   ============================================================ */

const CONFIG = {
  API_BASE:     'http://localhost:3000/api/v1',
  APP_NAME:     'OmniSkill Center',
  SENDBIRD_APP: '5B6EAC61-7A06-481E-9C4C-C4DB915AD030',
  VERSION:      '1.0.0',

  ROUTES: {
    login:          '/login.html',
    home:           '/index.html',
    studentDash:    '/pages/student/dashboard.html',
    teacherDash:    '/pages/teacher/dashboard.html',
    adminDash:      '/pages/admin/dashboard.html',
  },

  XP_THRESHOLDS: [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000],
};

Object.freeze(CONFIG);
