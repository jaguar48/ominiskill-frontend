/* ============================================================
   OmniSkill Center — Shared Utilities
   Pure functions — no side effects, no DOM dependencies.
   ============================================================ */

// ── Date helpers ──────────────────────────────────────────────
const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

const formatDateTime = (d) =>
  d ? new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';

const timeFromNow = (d) => {
  const diff = new Date(d) - Date.now();
  if (isNaN(diff)) return '—';
  const abs = Math.abs(diff);
  const h = Math.floor(abs / 3600000);
  const m = Math.floor((abs % 3600000) / 60000);
  const s = Math.floor((abs % 60000) / 1000);
  const past = diff < 0;
  if (h > 48) return (past ? '' : 'in ') + Math.floor(h/24) + 'd' + (past ? ' ago' : '');
  if (h > 0)  return (past ? '' : 'in ') + h + 'h ' + m + 'm' + (past ? ' ago' : '');
  if (m > 0)  return (past ? '' : 'in ') + m + 'm' + (past ? ' ago' : '');
  return past ? 'just now' : 'in ' + s + 's';
};

// ── XP / Level helpers ────────────────────────────────────────
const getLevel = (xp) => {
  const t = CONFIG.XP_THRESHOLDS;
  for (let i = t.length - 1; i >= 0; i--) if (xp >= t[i]) return i + 1;
  return 1;
};

const getLevelProgress = (xp) => {
  const t = CONFIG.XP_THRESHOLDS;
  const level = getLevel(xp);
  const curr = t[level - 1] || 0;
  const next = t[level] || 10000;
  return { level, curr, next, pct: Math.min(100, Math.round(((xp - curr) / (next - curr)) * 100)) };
};

// ── Avatar ────────────────────────────────────────────────────
const AVATAR_COLORS = ['#2563eb','#7c3aed','#10b981','#f59e0b','#ef4444','#0ea5e9','#8b5cf6','#14b8a6'];
const avatarColor    = (name = '') => AVATAR_COLORS[(name.charCodeAt(0) || 0) % AVATAR_COLORS.length];
const avatarInitials = (name = '') => name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase() || '?';

// ── String helpers ────────────────────────────────────────────
const truncate = (str = '', n = 60) => str.length > n ? str.slice(0, n) + '…' : str;

// ── Number formatting ─────────────────────────────────────────
const formatNumber   = (n) => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n);
const formatCurrency = (n, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(n);

// ── Query params ──────────────────────────────────────────────
const getParam = (key) => new URLSearchParams(window.location.search).get(key);
const setParam = (key, val) => {
  const url = new URL(window.location);
  val ? url.searchParams.set(key, val) : url.searchParams.delete(key);
  window.history.replaceState({}, '', url);
};

// ── Debounce ──────────────────────────────────────────────────
const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
};

// ── Category meta ─────────────────────────────────────────────
const CATEGORY_META = {
  ENGLISH:          { icon: '🇬🇧', color: '#dbeafe', text: '#1d4ed8', label: 'English' },
  PROGRAMMING:      { icon: '💻',  color: '#ede9fe', text: '#5b21b6', label: 'Programming' },
  IELTS_PREP:       { icon: '📝',  color: '#fef3c7', text: '#92400e', label: 'IELTS Prep' },
  BUSINESS_ENGLISH: { icon: '💼',  color: '#d1fae5', text: '#065f46', label: 'Business English' },
  KIDS_ENGLISH:     { icon: '🎈',  color: '#fce7f3', text: '#9d174d', label: "Kids' English" },
};
const getCategoryMeta = (cat) => CATEGORY_META[cat] || { icon: '📚', color: '#f3f4f6', text: '#374151', label: cat };

// ── Role meta ─────────────────────────────────────────────────
const ROLE_META = {
  STUDENT: { color: '#d1fae5', text: '#065f46' },
  TEACHER: { color: '#ede9fe', text: '#5b21b6' },
  ADMIN:   { color: '#fee2e2', text: '#991b1b' },
  PARENT:  { color: '#fef3c7', text: '#92400e' },
};

// ── Status meta ───────────────────────────────────────────────
const STATUS_META = {
  PENDING:   { color: '#fef3c7', text: '#92400e', label: 'Pending'   },
  CONFIRMED: { color: '#dbeafe', text: '#1d4ed8', label: 'Confirmed' },
  COMPLETED: { color: '#d1fae5', text: '#065f46', label: 'Completed' },
  CANCELLED: { color: '#fee2e2', text: '#991b1b', label: 'Cancelled' },
  LIVE:      { color: '#fce7f3', text: '#9d174d', label: 'Live'      },
  SCHEDULED: { color: '#e0f2fe', text: '#0369a1', label: 'Scheduled' },
};

// ── Render helpers ────────────────────────────────────────────
const chip = (text, color = 'var(--blue)', bg = 'var(--sky-light)') =>
  `<span style="background:${bg};color:${color};border-radius:99px;padding:3px 10px;font-size:12px;font-weight:600;font-family:var(--font-head);white-space:nowrap">${text}</span>`;

const pbar = (value, color = 'var(--blue)', h = 8, bg = 'var(--bg2)') =>
  `<div style="background:${bg};border-radius:99px;height:${h}px;overflow:hidden"><div style="height:100%;width:${Math.min(100,value)}%;border-radius:99px;background:linear-gradient(90deg,${color},${color}bb);transition:width .6s ease"></div></div>`;