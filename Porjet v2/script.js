(() => {
  // 1. Adaptive Grid
  function applyAdaptiveGrid() {
    const FONT_BASE = 16, baseWidth = 1920, coef = 0.6666;
    const w = window.innerWidth;
    const widthReduction = ((baseWidth - w) / baseWidth) * 100;
    const size = FONT_BASE - (FONT_BASE * (widthReduction * coef)) / 100;
    if (size > FONT_BASE) document.documentElement.style.fontSize = size + 'px';
    else document.documentElement.style.removeProperty('font-size');
  }
  applyAdaptiveGrid();
  window.addEventListener('resize', applyAdaptiveGrid);

  // 2. Lenis Smooth Scroll & Scroll Lock (Progressive & Offline/file:// Safe)
  window.scrollTo(0, 0);
  let lenis = null;
  let scrollLocked = false;
  try {
    import('https://unpkg.com/lenis@1.3.23/dist/lenis.mjs')
      .then((mod) => {
        const Lenis = mod?.default || mod;
        if (typeof Lenis === 'function') {
          lenis = new Lenis({ smoothWheel: true });
          if (scrollLocked) lenis.stop();
          const rafLenis = (t) => { lenis.raf(t); requestAnimationFrame(rafLenis); };
          requestAnimationFrame(rafLenis);
        }
      })
      .catch(() => { /* Graceful fallback to native scroll */ });
  } catch (_) { /* Graceful fallback */ }

  function stopScroll() {
    scrollLocked = true;
    lenis?.stop();
    const html = document.documentElement;
    html.style.position = 'relative'; html.style.overflow = 'hidden'; html.style.height = '100%';
  }
  function startScroll() {
    scrollLocked = false;
    const html = document.documentElement;
    html.style.removeProperty('position'); html.style.removeProperty('overflow'); html.style.removeProperty('height');
    lenis?.start();
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isHoverDevice = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function animateSpring({ from, to, tension = 210, friction = 26, onUpdate, onComplete }) {
    if (prefersReducedMotion) { onUpdate(to); if (onComplete) onComplete(); return () => {}; }
    const keys = Object.keys(to);
    const state = {};
    keys.forEach(k => { state[k] = { x: from[k] !== undefined ? from[k] : to[k], v: 0, target: to[k] }; });
    let rafId = null, lastTime = performance.now();
    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.032) || 1 / 60;
      lastTime = now;
      let settled = true;
      const vals = {};
      for (const k of keys) {
        const s = state[k];
        const accel = tension * (s.target - s.x) - friction * s.v;
        s.v += accel * dt; s.x += s.v * dt;
        if (Math.abs(s.target - s.x) > 0.001 || Math.abs(s.v) > 0.001) settled = false;
        else { s.x = s.target; s.v = 0; }
        vals[k] = s.x;
      }
      onUpdate(vals);
      if (!settled) rafId = requestAnimationFrame(tick);
      else if (onComplete) onComplete();
    }
    rafId = requestAnimationFrame(tick);
    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  function bindHoverSpring(triggerEl, targetEl, cfg) {
    if (!isHoverDevice || prefersReducedMotion || !triggerEl || !targetEl) return;
    let cancel = null;
    const current = { ...cfg.from };
    triggerEl.addEventListener('mouseenter', () => {
      if (cancel) cancel();
      cancel = animateSpring({
        from: { ...current }, to: cfg.to, tension: cfg.tension, friction: cfg.friction,
        onUpdate: (vals) => { Object.assign(current, vals); cfg.apply(targetEl, vals); }
      });
    });
    triggerEl.addEventListener('mouseleave', () => {
      if (cancel) cancel();
      cancel = animateSpring({
        from: { ...current }, to: cfg.from, tension: cfg.tension, friction: cfg.friction,
        onUpdate: (vals) => { Object.assign(current, vals); cfg.apply(targetEl, vals); }
      });
    });
  }

  // 3. Live Local Clock
  function updateClock() {
    const now = new Date();
    const rawH = now.getHours();
    const timeStr = `${rawH % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}${rawH >= 12 ? 'pm' : 'am'}`;
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dateStr = `${now.getDate()} ${months[now.getMonth()]}, ${now.getFullYear()}`;
    document.querySelectorAll('[data-live-time]').forEach(el => { el.textContent = timeStr; });
    document.querySelectorAll('[data-live-date]').forEach(el => { el.textContent = dateStr; });
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 4. Scroll Progress & Section Nav Highlight
  const progressBar = document.getElementById('scroll-progress');
  const jumpPills = document.querySelectorAll('.cs-jump-pill');
  const trackedSections = Array.from(jumpPills).map(pill => {
    const id = pill.getAttribute('href')?.replace('#', '');
    return { pill, el: id ? document.getElementById(id) : null };
  }).filter(x => x.el);

  function revealElement(el) {
    if (!el || el.dataset.revealedDone) return;
    el.dataset.revealedDone = '1';
    if (el.hasAttribute('data-spring-reveal')) {
      const yFrom = Number(el.dataset.y ?? 20), delay = Number(el.dataset.delay || 0);
      setTimeout(() => {
        el.classList.add('is-revealed');
        animateSpring({
          from: { op: 0, y: yFrom }, to: { op: 1, y: 0 }, tension: 200, friction: 24,
          onUpdate: ({ op, y }) => { el.style.opacity = op; el.style.transform = `translate3d(0, ${y}px, 0)`; }
        });
      }, delay);
    } else if (el.hasAttribute('data-line-reveal')) {
      const delay = Number(el.dataset.delay || 0);
      el.querySelectorAll('.line-inner').forEach((inner, i) => { inner.style.transitionDelay = `${delay + i * 100}ms`; });
      requestAnimationFrame(() => el.classList.add('is-visible'));
    }
  }

  const revealTargets = Array.from(document.querySelectorAll('[data-spring-reveal], [data-line-reveal]'));

  function checkVisibleReveals() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealTargets.forEach(el => {
      if (el.dataset.revealedDone) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 40 && rect.bottom > -40) revealElement(el);
    });
  }

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0 && progressBar) {
      progressBar.style.width = (scrollY / docHeight * 100) + '%';
    }
    const offset = scrollY + window.innerHeight * 0.28;
    let active = trackedSections[0];
    for (const item of trackedSections) {
      if (item.el.offsetTop <= offset) active = item;
    }
    if (active) {
      jumpPills.forEach(p => p.classList.remove('is-active'));
      active.pill.classList.add('is-active');
    }
    checkVisibleReveals();
  }, { passive: true });

  jumpPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      const id = pill.getAttribute('href')?.replace('#', '');
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 68;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // 5. Reveals & Hover Springs
  document.documentElement.classList.add('js-ready');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        revealElement(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 60px 0px' });
    revealTargets.forEach(el => io.observe(el));
  }
  requestAnimationFrame(checkVisibleReveals);

  document.querySelectorAll('[data-hover-scale]').forEach(el => {
    bindHoverSpring(el.parentElement || el, el, {
      from: { scale: 1 }, to: { scale: Number(el.dataset.hoverScale || 1.04) }, tension: 320, friction: 18,
      apply: (t, { scale }) => { t.style.transform = `scale(${scale})`; }
    });
  });
  document.querySelectorAll('[data-hover-lift]').forEach(el => {
    bindHoverSpring(el.parentElement || el, el, {
      from: { y: 0, op: 0.75 }, to: { y: -2, op: 1 }, tension: 320, friction: 22,
      apply: (t, { y, op }) => { t.style.transform = `translate3d(0, ${y}px, 0)`; t.style.opacity = op; }
    });
  });
  document.querySelectorAll('[data-pill-root]').forEach(root => {
    const badgeIcon = root.querySelector('.pill-badge svg');
    const dir = root.querySelector('.pill-badge')?.dataset.arrowDir;
    bindHoverSpring(root, root, {
      from: { scale: 1 }, to: { scale: 1.04 }, tension: 320, friction: 18,
      apply: (t, { scale }) => { t.style.transform = `scale(${scale})`; }
    });
    if (badgeIcon) {
      bindHoverSpring(root, badgeIcon, {
        from: { x: 0, y: 0 }, to: dir === 'up-right' ? { x: 2, y: -2 } : { x: 3, y: 0 }, tension: 320, friction: 18,
        apply: (t, { x, y }) => { t.style.transform = `translate3d(${x}px, ${y}px, 0)`; }
      });
    }
  });
  document.querySelectorAll('[data-hover-link]').forEach(link => {
    const span = link.querySelector('span');
    const isSmall = link.hasAttribute('data-link-small');
    bindHoverSpring(link, span, {
      from: { x: 0, op: isSmall ? 0.7 : 0.65 }, to: { x: isSmall ? 3 : 4, op: 1 }, tension: 320, friction: 22,
      apply: (t, { x, op }) => { t.style.transform = `translate3d(${x}px, 0, 0)`; t.style.opacity = op; }
    });
  });

  // 6. Interactive Prototype Switcher
  document.querySelectorAll('[data-proto-switcher]').forEach(switcher => {
    const tabs = switcher.querySelectorAll('.proto-tab');
    const grid = switcher.querySelector('.proto-stage-grid');
    const frames = switcher.querySelectorAll('.proto-frame');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const mode = tab.dataset.mode;
        tabs.forEach(t => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        if (mode === 'split') {
          grid?.classList.add('is-split');
          frames.forEach(f => f.classList.remove('is-hidden'));
        } else {
          grid?.classList.remove('is-split');
          frames.forEach(f => f.classList.toggle('is-hidden', f.dataset.frame !== mode));
        }
      });
    });
  });

  // 7. Image Lightbox Viewer
  const lightbox = document.getElementById('cs-lightbox');
  const lbImg = document.getElementById('cs-lb-img');
  const lbCaption = document.getElementById('cs-lb-caption');
  const zoomables = Array.from(document.querySelectorAll('[data-zoomable] img'));
  let currentZoomIdx = 0;

  function showLightbox(idx) {
    if (!lightbox || !lbImg || !zoomables.length) return;
    currentZoomIdx = ((idx % zoomables.length) + zoomables.length) % zoomables.length;
    const img = zoomables[currentZoomIdx];
    lbImg.src = img.src;
    lbImg.alt = img.alt || 'Case Study Artifact';
    if (lbCaption) {
      lbCaption.textContent = `${img.alt || 'Visual Artifact'} (${currentZoomIdx + 1} / ${zoomables.length})`;
    }
    stopScroll();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    startScroll();
  }

  zoomables.forEach((img, idx) => {
    const host = img.closest('[data-zoomable]');
    host?.addEventListener('click', () => showLightbox(idx));
  });
  document.getElementById('cs-lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('cs-lb-prev')?.addEventListener('click', (e) => { e.stopPropagation(); showLightbox(currentZoomIdx - 1); });
  document.getElementById('cs-lb-next')?.addEventListener('click', (e) => { e.stopPropagation(); showLightbox(currentZoomIdx + 1); });
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  // 8. Nav Overlay & Request Modal
  const navMenu = document.getElementById('nav-menu');
  const openMenuBtn = document.getElementById('open-menu-btn');
  function openNavMenu() {
    stopScroll(); navMenu?.classList.add('is-open'); navMenu?.setAttribute('aria-hidden', 'false');
    animateSpring({ from: { op: 0 }, to: { op: 1 }, tension: 280, friction: 32, onUpdate: ({ op }) => { if (navMenu) navMenu.style.opacity = op; } });
  }
  function closeNavMenu(keepLocked = false) {
    navMenu?.classList.remove('is-open'); navMenu?.setAttribute('aria-hidden', 'true');
    animateSpring({
      from: { op: 1 }, to: { op: 0 }, tension: 280, friction: 32,
      onUpdate: ({ op }) => { if (navMenu) navMenu.style.opacity = op; },
      onComplete: () => { if (!keepLocked) startScroll(); }
    });
  }
  openMenuBtn?.addEventListener('click', openNavMenu);
  document.getElementById('close-menu-btn')?.addEventListener('click', () => closeNavMenu(false));

  const reqModal = document.getElementById('request-modal');
  const reqPanel = document.getElementById('modal-panel');
  const reqForm = document.getElementById('request-form');
  const formView = document.getElementById('modal-form-view');
  const successView = document.getElementById('modal-success-view');
  const submitBtn = document.getElementById('req-submit-btn');
  const submitLabel = document.getElementById('req-submit-label');

  function openRequestModal() {
    stopScroll(); reqModal?.classList.add('is-open'); reqModal?.setAttribute('aria-hidden', 'false');
    animateSpring({
      from: { bgOp: 0, y: 28, op: 0 }, to: { bgOp: 1, y: 0, op: 1 }, tension: 260, friction: 30,
      onUpdate: ({ bgOp, y, op }) => {
        if (reqModal) reqModal.style.opacity = bgOp;
        if (reqPanel) { reqPanel.style.opacity = op; reqPanel.style.transform = `translate3d(0, ${y}px, 0)`; }
      }
    });
  }
  function closeRequestModal() {
    reqModal?.classList.remove('is-open'); reqModal?.setAttribute('aria-hidden', 'true');
    animateSpring({
      from: { bgOp: 1, y: 0, op: 1 }, to: { bgOp: 0, y: 18, op: 0 }, tension: 260, friction: 30,
      onUpdate: ({ bgOp, y, op }) => {
        if (reqModal) reqModal.style.opacity = bgOp;
        if (reqPanel) { reqPanel.style.opacity = op; reqPanel.style.transform = `translate3d(0, ${y}px, 0)`; }
      },
      onComplete: () => {
        startScroll();
        setTimeout(() => {
          reqForm?.reset(); if (formView) formView.style.display = 'block';
          successView?.classList.remove('is-active');
          if (submitLabel) submitLabel.textContent = 'Send request'; if (submitBtn) submitBtn.disabled = false;
        }, 300);
      }
    });
  }
  document.querySelectorAll('[data-open-request]').forEach(b => b.addEventListener('click', openRequestModal));
  document.getElementById('menu-start-project')?.addEventListener('click', () => { closeNavMenu(true); setTimeout(openRequestModal, 120); });
  document.getElementById('close-modal-btn')?.addEventListener('click', closeRequestModal);
  document.getElementById('modal-done-btn')?.addEventListener('click', closeRequestModal);
  reqModal?.addEventListener('click', (e) => { if (e.target === reqModal) closeRequestModal(); });
  modalPanelClickStop();
  function modalPanelClickStop() {
    reqPanel?.addEventListener('click', (e) => e.stopPropagation());
  }
  reqForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (submitLabel) submitLabel.textContent = 'Sending…'; if (submitBtn) submitBtn.disabled = true;
    setTimeout(() => { if (formView) formView.style.display = 'none'; successView?.classList.add('is-active'); }, 450);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox?.classList.contains('is-open')) closeLightbox();
      if (reqModal?.classList.contains('is-open')) closeRequestModal();
      if (navMenu?.classList.contains('is-open')) closeNavMenu(false);
    } else if (lightbox?.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') showLightbox(currentZoomIdx - 1);
      if (e.key === 'ArrowRight') showLightbox(currentZoomIdx + 1);
    }
  });
})();
