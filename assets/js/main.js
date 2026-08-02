/* ============================================================
   Fathima Nazir — Portfolio interactions
   ============================================================ */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- Year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav: scrolled state + mobile menu ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = $('#nav-toggle');
  const menu = $('#mobile-menu');
  if (toggle && menu) {
    const setMenu = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.hidden = !open;
    };
    toggle.addEventListener('click', () => setMenu(menu.hidden));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Hero terminal ---------- */
  const term = $('#terminal-body');
  if (term) {
    const lines = [
      { t: '$ npx playwright test --project=kyc', cls: '' },
      { t: '', cls: '' },
      { t: '✓ individual · joint · KYB onboarding', cls: 'ok' },
      { t: '✓ portfolio valuation — fractional-cent precision', cls: 'ok' },
      { t: '✓ NLQ engine — intent + response accuracy', cls: 'ok' },
      { t: '✗ joint KYC — confirmation email routed to', cls: 'fail' },
      { t: '  the wrong party', cls: 'fail' },
      { t: '', cls: '' },
      { t: '→ filed with repro steps + trace', cls: 'note' },
    ];

    if (prefersReduced) {
      term.innerHTML = lines.map(l => `<span class="${l.cls}">${l.t || '&nbsp;'}</span>`).join('\n');
    } else {
      let li = 0, ci = 0;
      const caret = document.createElement('span');
      caret.className = 'term-caret';
      const typeChar = () => {
        if (li >= lines.length) return;
        const line = lines[li];
        if (ci === 0) {
          const span = document.createElement('span');
          span.className = line.cls;
          span.dataset.line = String(li);
          term.appendChild(span);
          if (li > 0) term.insertBefore(document.createTextNode('\n'), term.lastChild);
        }
        const span = term.querySelector(`span[data-line="${li}"]`);
        if (ci < line.t.length) {
          span.textContent += line.t[ci];
          ci++;
          term.appendChild(caret);
          setTimeout(typeChar, 9 + Math.random() * 14);
        } else {
          ci = 0; li++;
          if (li < lines.length) {
            term.appendChild(caret);
            setTimeout(typeChar, line.t === '' ? 70 : 150);
          } else if (caret.parentNode) {
            caret.parentNode.removeChild(caret);
          }
        }
      };
      setTimeout(typeChar, 600);
    }
  }

  /* ---------- Contact form (Web3Forms) ---------- */
  const form = $('#contact-form');
  const statusEl = $('#form-status');
  if (form) {
    const submitBtn = $('#cf-submit');
    const keyInput = form.querySelector('input[name="access_key"]');
    const setStatus = (msg, kind) => {
      statusEl.textContent = msg;
      statusEl.className = 'form-status' + (kind ? ' ' + kind : '');
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!form.checkValidity()) { form.reportValidity(); return; }

      // Honeypot: silently drop bot submissions
      if (form.botcheck && form.botcheck.checked) return;

      const key = (keyInput && keyInput.value || '').trim();
      if (!key || key === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        setStatus('Contact form isn’t connected yet — reach me on LinkedIn.', 'err');
        return;
      }

      submitBtn.disabled = true;
      const original = submitBtn.textContent;
      submitBtn.textContent = 'Sending…';
      setStatus('', '');

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(form),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          form.reset();
          setStatus('Message sent — thank you. I’ll be in touch soon.', 'ok');
        } else {
          setStatus('Something went wrong. Try again, or reach me on LinkedIn.', 'err');
        }
      } catch (err) {
        setStatus('Network error. Try again, or reach me on LinkedIn.', 'err');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = original;
      }
    });
  }
})();
