/* ============================================================
   OmniSkill Center — API Client
   Single source for all HTTP calls.
   Change endpoint paths here → updates everywhere.
   ============================================================ */

const API = {
  // ── Core request ─────────────────────────────────────────
  async request(method, path, body, opts = {}) {
    const token = Auth.getToken();
    const url = `${CONFIG.API_BASE}${path}`;

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...opts.headers,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });

    // Auto-refresh on 401
    if (res.status === 401 && !opts.isRetry) {
      const refreshed = await Auth.tryRefresh();
      if (refreshed) return this.request(method, path, body, { ...opts, isRetry: true });
      Auth.clearSession();
      window.location.href = CONFIG.ROUTES.login;
      return;
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message?.message || data.message || `Error ${res.status}`);
    return data.data ?? data;
  },

  get(path, opts)         { return this.request('GET',    path, undefined, opts); },
  post(path, body, opts)  { return this.request('POST',   path, body, opts); },
  patch(path, body, opts) { return this.request('PATCH',  path, body, opts); },
  put(path, body, opts)   { return this.request('PUT',    path, body, opts); },
  delete(path, opts)      { return this.request('DELETE', path, undefined, opts); },

  // ── File upload (multipart) ───────────────────────────────
  async upload(path, formData) {
    const token = Auth.getToken();
    const res = await fetch(`${CONFIG.API_BASE}${path}`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || 'Upload failed');
    return data.data ?? data;
  },

  // ── Auth endpoints ────────────────────────────────────────
  auth: {
    register:       (b) => API.post('/auth/register', b),
    login:          (b) => API.post('/auth/login', b),
    refresh:        (b) => API.post('/auth/refresh', b),
    logout:         (b) => API.post('/auth/logout', b),
    me:             ()  => API.get('/auth/me'),
    forgotPassword: (b) => API.post('/auth/forgot-password', b),
    resetPassword:  (b) => API.post('/auth/reset-password', b),
    changePassword: (b) => API.post('/auth/change-password', b),
    googleLogin:    ()  => { window.location.href = `${CONFIG.API_BASE}/auth/google`; },
  },

  // ── Student endpoints ─────────────────────────────────────
  students: {
    dashboard:     ()  => API.get('/students/me/dashboard'),
    progress:      ()  => API.get('/students/me/progress'),
    schedule:      ()  => API.get('/students/me/schedule'),
    updateProfile: (b) => API.patch('/students/me/profile', b),
  },

  // ── Teacher endpoints ─────────────────────────────────────
  teachers: {
    list:            (p, cat) => API.get(`/teachers?page=${p||1}&pageSize=20${cat?`&category=${cat}`:''}`),
    getOne:          (id)     => API.get(`/teachers/${id}`),
    myProfile:       ()       => API.get('/teachers/me/profile'),
    myEarnings:      ()       => API.get('/teachers/me/earnings'),
    myStudents:      (p)      => API.get(`/teachers/me/students?page=${p||1}`),
    createProfile:   (b)      => API.post('/teachers/me/profile', b),
    updateProfile:   (b)      => API.patch('/teachers/me/profile', b),
    setAvailability: (b)      => API.patch('/teachers/me/availability', b),
  },

  // ── Course endpoints ──────────────────────────────────────
  courses: {
    list:          (p, cat, ag, q) => API.get(`/courses?page=${p||1}${cat?`&category=${cat}`:''}${ag?`&ageGroup=${ag}`:''}${q?`&search=${q}`:''}`),
    getOne:        (id)            => API.get(`/courses/${id}`),
    enroll:        (id)            => API.post(`/courses/${id}/enroll`, {}),
    myEnrollments: ()              => API.get('/courses/me/enrollments'),
    complete:      (contentId, score) => API.post(`/courses/content/${contentId}/complete`, { score }),
    create:        (b)            => API.post('/courses', b),
    addModule:     (id, b)        => API.post(`/courses/${id}/modules`, b),
    addContent:    (modId, b)     => API.post(`/courses/modules/${modId}/content`, b),
    publish:       (id)           => API.patch(`/courses/${id}/publish`, {}),
  },

  // ── Booking endpoints ─────────────────────────────────────
  bookings: {
    create:          (b)  => API.post('/bookings', b),
    cancel:          (id, b) => API.patch(`/bookings/${id}/cancel`, b),
    complete:        (id) => API.patch(`/bookings/${id}/complete`, {}),
    mine:            (p)  => API.get(`/bookings/me?page=${p||1}`),
    upcoming:        ()   => API.get('/bookings/me/upcoming'),
    teacherSchedule: (p)  => API.get(`/bookings/teacher/schedule?page=${p||1}`),
  },

  // ── Gamification endpoints ────────────────────────────────
  gamification: {
    myStats:     ()  => API.get('/gamification/me'),
    streak:      ()  => API.post('/gamification/me/streak', {}),
    leaderboard: (n) => API.get(`/gamification/leaderboard?limit=${n||20}`),
    badges:      ()  => API.get('/gamification/badges'),
  },

  // ── Notifications endpoints ───────────────────────────────
  notifications: {
    list:        (p)  => API.get(`/notifications?page=${p||1}`),
    markRead:    (id) => API.patch(`/notifications/${id}/read`, {}),
    markAllRead: ()   => API.patch('/notifications/read-all', {}),
  },

  // ── Review endpoints ──────────────────────────────────────
  reviews: {
    create:     (b)      => API.post('/reviews', b),
    forTeacher: (id, p)  => API.get(`/reviews/teacher/${id}?page=${p||1}`),
  },

  // ── Certificate endpoints ─────────────────────────────────
  certificates: {
    mine:   ()     => API.get('/certificates/me'),
    verify: (code) => API.get(`/certificates/verify/${code}`),
    issue:  (b)    => API.post('/certificates', b),
  },

  // ── Quiz endpoints ────────────────────────────────────────
  quiz: {
    get:        (contentId) => API.get(`/quiz/${contentId}`),
    submit:     (b)         => API.post('/quiz/submit', b),
    myAttempts: (contentId) => API.get(`/quiz/me/attempts${contentId?`?contentId=${contentId}`:''}`),
    leaderboard: (contentId) => API.get(`/quiz/${contentId}/leaderboard`),
  },

  // ── Materials endpoints ───────────────────────────────────
  materials: {
    mine:         (courseId) => API.get(`/materials/mine${courseId?`?courseId=${courseId}`:''}`),
    forCourse:    (courseId) => API.get(`/materials/course/${courseId}`),
    create:       (b)        => API.post('/materials', b),
    update:       (id, b)    => API.patch(`/materials/${id}`, b),
    togglePublic: (id)       => API.patch(`/materials/${id}/toggle-public`, {}),
    delete:       (id)       => API.delete(`/materials/${id}`),
  },

  // ── Earnings endpoints ────────────────────────────────────
  earnings: {
    mine:          () => API.get('/earnings/me'),
    adminOverview: () => API.get('/earnings/admin/overview'),
  },

  // ── Chat (Sendbird) endpoints ─────────────────────────────
  chat: {
    token:       ()               => API.get('/chat/token'),
    myChannels:  ()               => API.get('/chat/channels'),
    openChannel: (teacherUserId, channelName) => API.post('/chat/channels', { teacherUserId, channelName }),
    messages:    (channelUrl)     => API.get(`/chat/channels/${channelUrl}/messages`),
  },

  // ── Upload endpoints ──────────────────────────────────────
  upload: {
    avatar:   (file) => { const fd = new FormData(); fd.append('file', file); return API.upload('/upload/avatar', fd); },
    material: (file) => { const fd = new FormData(); fd.append('file', file); return API.upload('/upload/material', fd); },
  },

  // ── Admin endpoints ───────────────────────────────────────
  admin: {
    dashboard:       ()          => API.get('/admin/dashboard'),
    analytics:       ()          => API.get('/admin/analytics'),
    users:           (p, s, r)   => API.get(`/admin/users?page=${p||1}${s?`&search=${s}`:''}${r?`&role=${r}`:''}`),
    toggleUser:      (id)        => API.patch(`/admin/users/${id}/toggle-active`, {}),
    changeRole:      (id, role)  => API.patch(`/admin/users/${id}/role`, { role }),
    teachers:        (p, s)      => API.get(`/admin/teachers?page=${p||1}${s?`&search=${s}`:''}`),
    verifyTeacher:   (id)        => API.patch(`/admin/teachers/${id}/verify`, {}),
    unverifyTeacher: (id)        => API.patch(`/admin/teachers/${id}/unverify`, {}),
    courses:         (p)         => API.get(`/admin/courses?page=${p||1}`),
    toggleCourse:    (id)        => API.patch(`/admin/courses/${id}/toggle-published`, {}),
  },
};
