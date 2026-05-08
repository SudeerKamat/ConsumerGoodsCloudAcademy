/* ============================================================
   CG Cloud Academy — Common JavaScript
   Loaded by every page. Handles:
     1. Drawer open/close (mobile)
     2. Active nav highlighting
     3. Reading progress per page (localStorage)
     4. "Mark as complete" button
     5. Quick search across pages
     6. PWA service worker registration
     7. Deferred install prompt
   ============================================================ */

(function () {
  'use strict';

  // -------- 1. DRAWER (mobile) --------
  const menuBtn = document.querySelector('.appbar__menu-btn');
  const drawer  = document.querySelector('.drawer');
  const scrim   = document.querySelector('.drawer-scrim');

  function openDrawer()  { drawer?.classList.add('is-open');  scrim?.classList.add('is-open'); }
  function closeDrawer() { drawer?.classList.remove('is-open'); scrim?.classList.remove('is-open'); }

  menuBtn?.addEventListener('click', openDrawer);
  scrim?.addEventListener('click',  closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  // -------- 2. ACTIVE NAV LINK --------
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.drawer__link').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === here) a.classList.add('is-active');
  });

  // -------- 3. PROGRESS TRACKING --------
  // Pages that count toward overall progress
  const TRACKED_PAGES = [
    'introduction.html', 'data-model.html', 'retail-execution.html',
    'visit-management.html', 'order-management.html', 'assortment.html',
    'promotions.html', 'mobile-offline.html', 'einstein.html',
    'implementation.html', 'architect-guide.html'
  ];

  function getCompleted() {
    try { return JSON.parse(localStorage.getItem('cgca:completed') || '[]'); }
    catch { return []; }
  }
  function setCompleted(arr) {
    localStorage.setItem('cgca:completed', JSON.stringify(arr));
  }

  function updateProgressBadge() {
    const done = getCompleted();
    const pct = Math.round((done.length / TRACKED_PAGES.length) * 100);

    // FIX: target the TEXT span (not the icon span) by excluding the icon class.
    // The badge HTML has two spans: <span class="material-symbols-outlined">icon</span>
    // followed by <span>0% complete</span>. The previous selector grabbed the icon
    // span and overwrote the icon, leaving the second span's text untouched.
    const badge = document.querySelector('.appbar__progress span:not(.material-symbols-outlined)');
    if (badge) badge.textContent = `${pct}% complete`;

    const bar = document.querySelector('[data-progress-bar]');
    if (bar) bar.style.width = pct + '%';
    const stat = document.querySelector('[data-progress-stat]');
    if (stat) stat.textContent = `${done.length} / ${TRACKED_PAGES.length}`;

    // Mark completed links in drawer
    document.querySelectorAll('.drawer__link').forEach(a => {
      const h = (a.getAttribute('href') || '').toLowerCase();
      if (done.includes(h)) a.classList.add('is-completed');
    });
  }
  updateProgressBadge();

  // Mark complete button
  const markBtn = document.querySelector('[data-mark-complete]');
  if (markBtn) {
    const page = here;
    const done = getCompleted();
    if (done.includes(page)) {
      markBtn.textContent = '✓ Completed';
      markBtn.classList.add('btn--outline');
      markBtn.classList.remove('btn--primary');
    }
    markBtn.addEventListener('click', () => {
      let list = getCompleted();
      if (list.includes(page)) {
        list = list.filter(p => p !== page);
        markBtn.textContent = 'Mark as complete';
        markBtn.classList.remove('btn--outline');
        markBtn.classList.add('btn--primary');
      } else {
        list.push(page);
        markBtn.textContent = '✓ Completed';
        markBtn.classList.add('btn--outline');
        markBtn.classList.remove('btn--primary');
      }
      setCompleted(list);
      updateProgressBadge();
    });
  }

  // Reset progress (debug/utility) — exposed on window
  window.cgcaResetProgress = function () {
    localStorage.removeItem('cgca:completed');
    localStorage.removeItem('cgca:quiz');
    location.reload();
  };

  // -------- 4. QUICK SEARCH --------
  // Tiny in-page jump search across pages by title/keywords
  const SEARCH_INDEX = [
    { t: 'Home',                    u: 'index.html',            k: 'dashboard start home overview' },
    { t: 'Introduction',            u: 'introduction.html',     k: 'cg consumer goods cloud what is overview retail' },
    { t: 'Data Model',              u: 'data-model.html',       k: 'objects retailstore visit account product erd schema' },
    { t: 'Retail Execution',        u: 'retail-execution.html', k: 'store visits perfect store kpi audit shelf' },
    { t: 'Visit Management',        u: 'visit-management.html', k: 'visit plan tasks survey check-in route' },
    { t: 'Order Management',        u: 'order-management.html', k: 'order delivery return invoice penny perfect pricing' },
    { t: 'Assortment',              u: 'assortment.html',       k: 'assortment product distribution must stock list' },
    { t: 'Trade Promotions',        u: 'promotions.html',       k: 'tpm trade promotion budget claim funds' },
    { t: 'Mobile & Offline',        u: 'mobile-offline.html',   k: 'mobile field rep app offline sync' },
    { t: 'Einstein for CG',         u: 'einstein.html',         k: 'ai einstein image recognition vision visit recommendation' },
    { t: 'Implementation Guide',    u: 'implementation.html',   k: 'setup configure permissions enable' },
    { t: 'Architect Guide',         u: 'architect-guide.html',  k: 'architect best practices design patterns' },
    { t: 'Trailhead',               u: 'trailhead.html',        k: 'trailhead modules badges projects superbadge' },
    { t: 'Quizzes',                 u: 'quiz.html',             k: 'quiz assessment test practice exam' },
    { t: 'Glossary',                u: 'glossary.html',         k: 'terms definitions glossary acronyms' }
  ];

  const searchInput = document.querySelector('.appbar__search input');
  if (searchInput) {
    searchInput.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const q = searchInput.value.trim().toLowerCase();
      if (!q) return;
      const hit = SEARCH_INDEX.find(i =>
        i.t.toLowerCase().includes(q) || i.k.includes(q));
      if (hit) location.href = hit.u;
      else searchInput.style.borderColor = 'var(--md-error)';
    });
  }

  // -------- 5. TABS --------
  document.querySelectorAll('.tabs').forEach(tabset => {
    const btns   = tabset.querySelectorAll('.tabs__btn');
    const panels = document.querySelectorAll(`[data-tab-group="${tabset.dataset.tabGroup}"]`);
    btns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('is-active'));
        panels.forEach(p => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        panels[i]?.classList.add('is-active');
      });
    });
  });

  // -------- 6. SMOOTH ANCHOR SCROLL with offset --------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // -------- 7. PWA SERVICE WORKER --------
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js')
        .then(reg => console.info('[CGCA] SW registered', reg.scope))
        .catch(err => console.warn('[CGCA] SW failed', err));
    });
  }

  // -------- 8. INSTALL PROMPT (Add to Home Screen) --------
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    const installBtn = document.querySelector('[data-install]');
    if (installBtn) {
      installBtn.style.display = 'inline-flex';
      installBtn.addEventListener('click', async () => {
        installBtn.style.display = 'none';
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      });
    }
  });

})();
