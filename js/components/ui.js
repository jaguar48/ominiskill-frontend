/* ============================================================
   UI Helpers — render functions only.
   All constants (AVATAR_COLORS, CATEGORY_META, etc.) live in
   utils.js which loads first. Do NOT redeclare them here.
   ============================================================ */

const UI = {
  // Avatar
  avatar(url, name = '', size = 36) {
    const color = avatarColor(name);
    if (url) return `<img src="${url}" alt="${name}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;flex-shrink:0"/>`;
    return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(135deg,${color},${color}cc);display:flex;align-items:center;justify-content:center;color:#fff;font-family:var(--font-head);font-weight:800;font-size:${Math.round(size*.38)}px;flex-shrink:0">${avatarInitials(name)}</div>`;
  },

  // Status chip
  statusChip(status) {
    const c = STATUS_META[status] || { bg:'var(--bg2)', color:'var(--text2)' };
    return chip(status, c.color, c.bg);
  },

  // Role chip
  roleChip(role) {
    const c = ROLE_META[role] || { bg:'var(--bg2)', color:'var(--text2)' };
    return chip(role, c.color, c.bg);
  },

  // Category chip
  categoryChip(cat) {
    const m = getCategoryMeta(cat);
    return chip(m.label, m.text, m.color);
  },

  // Stars
  stars(rating = 0, max = 5) {
    const full = Math.round(rating);
    return Array.from({length:max}, (_,i) =>
      `<span style="color:${i<full?'#fbbf24':'var(--bg2)'}">★</span>`
    ).join('');
  },

  // XP bar
  xpBar(xp) {
    const p = getLevelProgress(xp);
    return `<div style="display:flex;align-items:center;gap:8px">
      <span style="font-size:11px;color:var(--text3);white-space:nowrap;font-family:var(--font-head)">Lv.${p.level}</span>
      ${pbar(p.pct, 'var(--blue)', 7)}
      <span style="font-size:11px;color:var(--text3);white-space:nowrap">${xp} XP</span>
    </div>`;
  },

  // Skeleton
  skeleton(h = 80, w = '100%', r = 10) {
    return `<div class="skeleton" style="height:${h}px;width:${w};border-radius:${r}px"></div>`;
  },
  skeletons(n = 3, h = 80) {
    return Array.from({length:n}, () => UI.skeleton(h)).join('');
  },

  // Empty state
  empty(title, sub = '', icon = '📭') {
    return `<div class="empty-state">
      <div class="empty-state-icon">${icon}</div>
      <div class="empty-state-title">${title}</div>
      ${sub ? `<div class="empty-state-sub">${sub}</div>` : ''}
    </div>`;
  },

  // Error state
  error(msg = 'Something went wrong') {
    return `<div class="empty-state">
      <div class="empty-state-icon">⚠️</div>
      <div class="empty-state-title" style="color:var(--coral)">${msg}</div>
    </div>`;
  },

  // Pagination
  pagination(meta, onPage) {
    if (!meta || meta.totalPages <= 1) return '';
    return `<div class="pagination">
      ${Array.from({length:meta.totalPages}, (_,i) => i+1).map(p => `
        <button class="page-btn ${p===meta.page?'active':''}" onclick="(${onPage})(${p})">${p}</button>
      `).join('')}
    </div>`;
  },

  setLoading(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  },
};