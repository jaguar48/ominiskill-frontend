/* ============================================================
   Modal Component
   Usage:
     Modal.open('my-modal')
     Modal.close('my-modal')
     Modal.confirm('Are you sure?').then(ok => ...)
   ============================================================ */

const Modal = {
  open(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
  },

  close(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
  },

  closeAll() {
    document.querySelectorAll('.modal-overlay.open').forEach(el => {
      el.classList.remove('open');
    });
    document.body.style.overflow = '';
  },

  confirm(message, { title = 'Confirm', confirmText = 'Confirm', cancelText = 'Cancel', danger = false } = {}) {
    return new Promise((resolve) => {
      // Remove existing confirm modal
      document.getElementById('_confirm-modal')?.remove();

      const el = document.createElement('div');
      el.id = '_confirm-modal';
      el.className = 'modal-overlay open';
      el.innerHTML = `
        <div class="modal">
          <div class="modal-title">${title}</div>
          <p style="font-size:14px;color:var(--text-2);line-height:1.6;margin-bottom:24px">${message}</p>
          <div style="display:flex;gap:10px;justify-content:flex-end">
            <button id="_confirm-cancel" class="btn btn-ghost btn-md">${cancelText}</button>
            <button id="_confirm-ok" class="btn ${danger ? 'btn-danger' : 'btn-primary'} btn-md">${confirmText}</button>
          </div>
        </div>
      `;
      document.body.appendChild(el);
      document.body.style.overflow = 'hidden';

      const cleanup = (result) => {
        el.remove();
        document.body.style.overflow = '';
        resolve(result);
      };

      document.getElementById('_confirm-ok').onclick    = () => cleanup(true);
      document.getElementById('_confirm-cancel').onclick = () => cleanup(false);
      el.onclick = (e) => { if (e.target === el) cleanup(false); };
    });
  },
};

// Close on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) Modal.closeAll();
});
// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') Modal.closeAll();
});
