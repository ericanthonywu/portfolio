(function () {
  'use strict';

  const THEME_KEY = 'ea_portfolio_theme';
  const WEB3FORMS_KEY = 'e24711e5-ecf8-4265-a880-68e184e1c72e';
  const EMAIL_ADDRESS = 'ericanthonywu89@gmail.com';

  function applyTheme(theme, persist) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    const root = document.documentElement;
    root.setAttribute('data-theme-switching', '');
    root.setAttribute('data-theme', resolved);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.removeAttribute('data-theme-switching');
      });
    });

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolved === 'light' ? '#f8fafc' : '#0b1120');
    }

    const btn = document.getElementById('themeToggle');
    const label = document.getElementById('themeToggleLabel');
    if (btn) {
      const next = resolved === 'light' ? 'dark' : 'light';
      btn.setAttribute('aria-pressed', resolved === 'dark' ? 'true' : 'false');
      btn.setAttribute('aria-label', `Current theme: ${resolved}. Switch to ${next} theme`);
    }
    if (label) {
      label.textContent = resolved === 'light' ? 'Light' : 'Dark';
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, resolved);
      } catch (e) {}
    }
  }

  function initThemeToggle() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current, false);

    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(active === 'light' ? 'dark' : 'light', true);
    });
  }

  function initMobileDrawer() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    toggle.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      setOpen(!isOpen);
    });

    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) setOpen(false);
    });

    drawer.querySelectorAll('a[href]').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initArchitectureTabs() {
    const tablist = document.querySelector('[role="tablist"]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

    function activateTab(nextTab, moveFocus) {
      tabs.forEach((tab, idx) => {
        const selected = tab === nextTab;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        if (panels[idx]) {
          panels[idx].hidden = !selected;
        }
      });
      if (moveFocus) nextTab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab, false));
      tab.addEventListener('keydown', (e) => {
        let targetIdx = null;
        if (e.key === 'ArrowRight') targetIdx = (index + 1) % tabs.length;
        if (e.key === 'ArrowLeft') targetIdx = (index - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') targetIdx = 0;
        if (e.key === 'End') targetIdx = tabs.length - 1;
        if (targetIdx !== null) {
          e.preventDefault();
          activateTab(tabs[targetIdx], true);
        }
      });
    });

    // Allow project index deep-links to open a specific architecture blueprint tab
    document.querySelectorAll('[data-open-tab]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const targetId = trigger.getAttribute('data-open-tab');
        const matchingTab = document.getElementById(targetId);
        if (matchingTab) activateTab(matchingTab, false);
      });
    });
  }

  function initProjectFilter() {
    const buttons = Array.from(document.querySelectorAll('.filter-btn'));
    const searchInput = document.getElementById('projectSearch');
    const items = Array.from(document.querySelectorAll('.project-item'));
    const emptyState = document.getElementById('projectEmptyState');
    const emptyText = document.getElementById('projectEmptyText');
    const resetBtn = document.getElementById('resetProjectFilter');
    if (!items.length) return;

    let activeCategory = 'all';

    function applyFilter() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      let visibleCount = 0;

      items.forEach((item) => {
        const cats = (item.getAttribute('data-categories') || '').split(' ');
        const matchesCategory = activeCategory === 'all' || cats.includes(activeCategory);
        const matchesQuery = !query || item.textContent.toLowerCase().includes(query);
        const show = matchesCategory && matchesQuery;
        item.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
        if (visibleCount === 0 && emptyText) {
          emptyText.textContent = query
            ? `No shipped systems match "${searchInput.value.trim()}" in the selected category.`
            : 'No shipped systems match the selected category.';
        }
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-filter') || 'all';
        buttons.forEach((b) => {
          const selected = b === btn;
          b.classList.toggle('is-active', selected);
          b.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        if (searchInput) searchInput.value = '';
        buttons.forEach((b) => {
          const isAll = b.getAttribute('data-filter') === 'all';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
        });
        applyFilter();
        if (searchInput) searchInput.focus();
      });
    }
  }

  function initCopyEmail() {
    const btn = document.getElementById('copyEmailBtn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      if (!navigator.clipboard) {
        window.location.href = `mailto:${EMAIL_ADDRESS}`;
        return;
      }
      navigator.clipboard.writeText(EMAIL_ADDRESS).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = original;
        }, 2200);
      }).catch(() => {
        window.location.href = `mailto:${EMAIL_ADDRESS}`;
      });
    });
  }

  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('.nav__link[href^="#"]'));
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    const map = new Map();
    navLinks.forEach((link) => {
      const sec = document.querySelector(link.getAttribute('href'));
      if (sec) map.set(sec, link);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.removeAttribute('aria-current'));
          const active = map.get(entry.target);
          if (active) active.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px' });

    map.forEach((_, sec) => observer.observe(sec));
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusEl = document.getElementById('formStatus');
    if (!form || !submitBtn || !statusEl) return;

    const fields = [
      { id: 'name', errId: 'nameError', check: (v) => v.trim().length >= 2, msg: 'Enter your name (at least 2 characters).' },
      { id: 'email', errId: 'emailError', check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Enter a valid email address such as name@company.com.' },
      { id: 'topic', errId: 'topicError', check: (v) => v.trim().length > 0, msg: 'Select an inquiry topic.' },
      { id: 'message', errId: 'messageError', check: (v) => v.trim().length >= 10, msg: 'Write a short message (at least 10 characters).' }
    ];

    function validateField(f) {
      const input = document.getElementById(f.id);
      const err = document.getElementById(f.errId);
      if (!input || !err) return true;
      const ok = f.check(input.value);
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      err.hidden = ok;
      err.textContent = ok ? '' : f.msg;
      return ok;
    }

    fields.forEach((f) => {
      const input = document.getElementById(f.id);
      if (!input) return;
      input.addEventListener('blur', () => validateField(f));
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') validateField(f);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      statusEl.hidden = true;

      let firstInvalid = null;
      fields.forEach((f) => {
        const ok = validateField(f);
        if (!ok && !firstInvalid) firstInvalid = document.getElementById(f.id);
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.textContent = 'Sending message...';

      const data = Object.fromEntries(new FormData(form));
      data.access_key = WEB3FORMS_KEY;
      data.subject = `[Portfolio] ${data.inquiry_type || 'Inquiry'} (${data.name})`;

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(data)
        });
        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || 'Form service rejected the request');
        }
        form.reset();
        statusEl.className = 'form-status form-status--success';
        statusEl.textContent = 'Message sent. I will reply within 1 business day.';
        statusEl.hidden = false;
      } catch (err) {
        const subject = encodeURIComponent(`[Portfolio] ${data.inquiry_type || 'Inquiry'} from ${data.name}`);
        const body = encodeURIComponent(`Name: ${data.name}
Email: ${data.email}
Topic: ${data.inquiry_type}

Message:
${data.message}`);
        window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
        statusEl.className = 'form-status form-status--error';
        statusEl.textContent = 'Could not reach the form service. Opening your email app with your message filled in.';
        statusEl.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = originalLabel;
      }
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((reg) => reg.unregister());
      });
      return;
    }
    if (location.protocol === 'https:') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js').catch(() => {});
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileDrawer();
    initArchitectureTabs();
    initProjectFilter();
    initCopyEmail();
    initScrollSpy();
    initContactForm();
    registerServiceWorker();
  });
})();
