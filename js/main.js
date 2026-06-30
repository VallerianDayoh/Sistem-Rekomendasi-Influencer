// main.js — Layout & UI orchestrator
import { Auth } from './auth.js';
import { Icons, el } from './utils.js';

export const App = {
  _user: null,

  init() {
    this._user = Auth.getCurrentUser();
    this.setupToasts();
    this.setupLoading();
    this.renderLayout();
    this.setupModalAccessibility();
  },

  // ─── Toast ────────────────────────────────────────────────────────────────
  setupToasts() {
    if (!document.getElementById('toast-container')) {
      const c = el('div', '');
      c.id = 'toast-container';
      c.setAttribute('role', 'status');
      c.setAttribute('aria-live', 'polite');
      c.setAttribute('aria-atomic', 'true');
      document.body.appendChild(c);
    }
    // Add skip-to-content link for accessibility
    if (!document.getElementById('skip-to-content')) {
      const skip = el('a', '');
      skip.id = 'skip-to-content';
      skip.href = '#main-content';
      skip.textContent = 'Skip to main content';
      skip.style.cssText = 'position:absolute;top:-100px;left:0;background:var(--color-primary);color:#fff;padding:8px 16px;z-index:99999;border-radius:0 0 var(--rounded-sm) 0;text-decoration:none;font-size:14px;';
      skip.addEventListener('focus', () => { skip.style.top = '0'; });
      skip.addEventListener('blur', () => { skip.style.top = '-100px'; });
      document.body.prepend(skip);
    }
  },

  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = el('div', `toast toast-${type}`);
    const icon = el('div', '');
    icon.innerHTML = type === 'success' ? Icons['check-circle'] : Icons.close;
    toast.appendChild(icon);
    toast.appendChild(el('span', '', message));
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('closing');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  // ─── Loading overlay ──────────────────────────────────────────────────────
  setupLoading() {
    if (!document.getElementById('loading-overlay')) {
      const overlay = el('div', '');
      overlay.id = 'loading-overlay';
      overlay.appendChild(el('div', 'spinner'));
      document.body.appendChild(overlay);
    }
  },
  showLoading()  { document.getElementById('loading-overlay')?.classList.add('active'); },
  hideLoading()  { document.getElementById('loading-overlay')?.classList.remove('active'); },

  // ─── Modal Accessibility ───────────────────────────────────────────────────
  setupModalAccessibility() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal-overlay.active');
        if (activeModal) {
          activeModal.classList.remove('active');
          // Return focus to trigger element
          const trigger = document.activeElement;
          if (trigger) trigger.blur();
        }
      }
    });

    // Observe modal open to set aria attributes and trap focus
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(m => {
        const modal = m.target;
        if (modal.classList.contains('active')) {
          modal.setAttribute('role', 'dialog');
          modal.setAttribute('aria-modal', 'true');
          modal.setAttribute('aria-label', modal.querySelector('.modal-header h3')?.textContent || 'Dialog');
          // Focus first form element
          const firstInput = modal.querySelector('input, select, textarea, button[type="submit"]');
          if (firstInput) setTimeout(() => firstInput.focus(), 100);
        } else {
          modal.removeAttribute('aria-modal');
        }
      });
    });

    document.querySelectorAll('.modal-overlay').forEach(modal => {
      observer.observe(modal, { attributes: true, attributeFilter: ['class'] });
    });
  },

  // ─── Layout renderer ──────────────────────────────────────────────────────
  renderLayout() {
    this._renderGlobalNav();
    this._renderSidebar();
    this._renderPageHeader();
    this._setupSidebarToggle();
    window.logout = () => Auth.logout();
  },

  _renderGlobalNav() {
    const nav = document.querySelector('.global-nav');
    if (!nav) return;
    nav.setAttribute('role', 'navigation');
    nav.setAttribute('aria-label', 'Global navigation');
    const user = this._user;
    const roleBadge = user ? `<span class="role-badge">${user.role === 'admin' ? 'Admin' : 'UMKM'}</span>` : '';
    const email    = user?.email ?? '';

    nav.innerHTML = `
      <div class="nav-left">
        <button class="sidebar-toggle-btn" id="sidebar-toggle" aria-label="Toggle navigation">
          ${Icons.menu}
        </button>
        <a href="${user?.role === 'admin' ? 'dashboard.html' : 'dashboard.html'}" class="nav-brand">
          ${Icons.target}
          <span class="brand-text">Sistem <span class="brand-accent">Rekomendasi</span></span>
        </a>
      </div>
      <div class="nav-right">
        ${roleBadge}
        <span class="nav-user-email">${email}</span>
        <button class="btn btn-glass" onclick="logout()" id="btn-logout">
          ${Icons.logout}
          <span>Logout</span>
        </button>
      </div>`;

    /* Glass nav scroll effect */
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  },

  _navItems() {
    const user = this._user;
    if (!user) return [];
    if (user.role === 'admin') {
      return [
        { url: 'dashboard.html',   icon: 'dashboard',   text: 'Dashboard' },
        { url: 'influencer.html',  icon: 'people',      text: 'Influencer' },
        { url: 'criteria.html',    icon: 'list',        text: 'Kriteria' },
        { url: 'weights.html',     icon: 'sliders',     text: 'Bobot Kriteria' },
        { url: 'values.html',      icon: 'grid',        text: 'Nilai Alternatif' },
        { url: 'calculation.html', icon: 'calculator',  text: 'Perhitungan SAW' },
        { url: 'ranking.html',     icon: 'trophy',      text: 'Ranking' },
      ];
    }
    return [
      { url: 'dashboard.html',      icon: 'dashboard', text: 'Dashboard' },
      { url: 'influencers.html',    icon: 'people',    text: 'Data Influencer' },
      { url: 'weights.html',        icon: 'sliders',   text: 'Atur Prioritas' },
      { url: 'recommendation.html', icon: 'star',      text: 'Rekomendasi' },
      { url: 'detail.html?idx=0',   icon: 'calculator',text: 'Detail Perhitungan' },
    ];
  },

  _renderSidebar() {
    const sidebar = document.querySelector('.sidebar-nav');
    if (!sidebar) return;

    const path     = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    const items    = this._navItems();

    // Nav items
    const navHTML = items.map(link => {
      const isActive = filename === link.url;
      return `<a href="${link.url}" class="sidebar-link ${isActive ? 'active' : ''}" title="${link.text}" ${isActive ? 'aria-current="page"' : ''}>
        <span class="sidebar-icon">${Icons[link.icon] ?? ''}</span>
        <span class="sidebar-label">${link.text}</span>
      </a>`;
    }).join('');

    // Logout at bottom of sidebar
    const logoutHTML = `
      <div class="sidebar-footer">
        <a href="#" class="sidebar-link sidebar-logout" onclick="logout(); return false;">
          <span class="sidebar-icon">${Icons.logout}</span>
          <span class="sidebar-label">Logout</span>
        </a>
      </div>`;

    sidebar.innerHTML = navHTML;

    // Append logout to sidebar (parent element)
    const sidebarEl = document.querySelector('.sidebar');
    if (sidebarEl) {
      sidebarEl.setAttribute('role', 'navigation');
      sidebarEl.setAttribute('aria-label', 'Sidebar navigation');
      if (!sidebarEl.querySelector('.sidebar-footer')) {
        sidebarEl.insertAdjacentHTML('beforeend', logoutHTML);
      }
    }
  },

  _renderPageHeader() {
    const pageTitle = document.querySelector('.page-title');
    if (!pageTitle) return;
    // The title is already in the HTML; nothing needed here.
    // Sub-nav-frosted is handled per-page in HTML.
  },

  _setupSidebarToggle() {
    const btn     = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (!btn || !sidebar) return;

    const closeSidebar = () => {
      sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
    };

    btn.addEventListener('click', () => {
      const isMobile = window.innerWidth <= 833;
      if (isMobile) {
        const isOpen = sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('active');
        btn.setAttribute('aria-expanded', isOpen);
      } else {
        const isCollapsed = sidebar.classList.toggle('collapsed');
        btn.setAttribute('aria-expanded', !isCollapsed);
      }
    });

    if (overlay) {
      overlay.addEventListener('click', closeSidebar);
    }

    // Close mobile sidebar when a nav link is clicked
    sidebar.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 833) closeSidebar();
      });
    });
  },
};

// ES modules are deferred — DOMContentLoaded may have already fired.
// Check readyState first so the sidebar renders on every page load.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => App.init());
} else {
  App.init();
}
