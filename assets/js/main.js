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
          const el = entry.target;
          const sibs = Array.from(el.parentElement ? el.parentElement.children : [el]).filter(c => c.classList.contains('reveal'));
          const idx = sibs.indexOf(el);
          el.style.transitionDelay = Math.min(idx * 70, 350) + 'ms';
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Count-up metrics ---------- */
  const counters = $$('.metric__num');
  const runCounter = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    if (prefersReduced) { el.textContent = target.toLocaleString() + suffix; return; }
    const dur = 1500;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { runCounter(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Hero terminal typing ---------- */
  const term = $('#terminal-body');
  if (term) {
    const lines = [
      { t: '$ npm run test:regression', cls: '' },
      { t: '', cls: '' },
      { t: 'Running 1,284 tests · 8 workers · sharded', cls: 'dim' },
      { t: '✓ auth · storageState reused', cls: 'ok' },
      { t: '✓ kyc/kyb onboarding flows', cls: 'ok' },
      { t: '✓ api · 1000+ contracts validated', cls: 'ok' },
      { t: '✓ fintech · fractional-cent precision', cls: 'ok' },
      { t: '✓ nlq-engine · intent + accuracy', cls: 'ok' },
      { t: '✓ visual regression', cls: 'ok' },
      { t: '', cls: '' },
      { t: '1284 passed  ·  0 failed  ·  42.7s', cls: 'g' },
      { t: '◆ all systems green — ship with confidence', cls: 'v' },
    ];

    if (prefersReduced) {
      term.innerHTML = lines.map(l => `<span class="${l.cls}">${l.t || '&nbsp;'}</span>`).join('\n');
    } else {
      let li = 0, ci = 0;
      const caret = document.createElement('span');
      caret.className = 'term-caret';
      const typeChar = () => {
        if (li >= lines.length) { return; }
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
          setTimeout(typeChar, 14 + Math.random() * 22);
        } else {
          ci = 0; li++;
          const pause = line.t === '' ? 90 : (li >= lines.length ? 0 : 190);
          if (li < lines.length) { term.appendChild(caret); setTimeout(typeChar, pause); }
          else { if (caret.parentNode) caret.parentNode.removeChild(caret); }
        }
      };
      // Kick off shortly after load
      setTimeout(typeChar, 650);
    }
  }

  /* ---------- Background particle constellation ---------- */
  const canvas = $('#bg-canvas');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let w, h, dpr, particles = [], raf;
    const COLORS = ['53,230,208', '36,195,230', '139,125,255'];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = Math.floor(window.innerWidth * dpr);
      h = canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      const count = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 20000), 90);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22 * dpr,
        vy: (Math.random() - 0.5) * 0.22 * dpr,
        r: (Math.random() * 1.6 + 0.6) * dpr,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const LINK = 130;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const linkDist = LINK * dpr;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},0.7)`;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const a = (1 - dist / linkDist) * 0.28;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${p.c},${a})`;
            ctx.lineWidth = 0.6 * dpr;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 200); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { cancelAnimationFrame(raf); }
      else { cancelAnimationFrame(raf); draw(); }
    });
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

      // Native validation first
      if (!form.checkValidity()) { form.reportValidity(); return; }

      // Honeypot: silently drop bot submissions
      if (form.botcheck && form.botcheck.checked) return;

      const key = (keyInput && keyInput.value || '').trim();
      if (!key || key === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        setStatus('⚠ Contact form isn’t connected yet — meanwhile, reach me on LinkedIn.', 'err');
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
          setStatus('✓ Message sent — thank you! I’ll be in touch soon.', 'ok');
        } else {
          setStatus('✕ Something went wrong. Please try again or reach me on LinkedIn.', 'err');
        }
      } catch (err) {
        setStatus('✕ Network error. Please try again or reach me on LinkedIn.', 'err');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = original;
      }
    });
  }
})();
