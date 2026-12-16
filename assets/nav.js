document.addEventListener('DOMContentLoaded', () => {
  const bar = document.querySelector('header .bar');
  const nav = bar && bar.querySelector('nav');
  if (!bar || !nav || bar.querySelector('.nav-toggle')) return;
  const openIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
  const closeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Open menu' : 'Abrir menú');
  btn.innerHTML = openIcon;
  const navLang = nav.querySelector('a.lang');
  if (navLang && !bar.querySelector('.lang-quick')) {
    const quick = document.createElement('a');
    quick.className = 'lang-quick';
    quick.href = navLang.getAttribute('href') || '#';
    const targetLang = navLang.getAttribute('lang') || (document.documentElement.lang === 'en' ? 'es' : 'en');
    quick.lang = targetLang;
    quick.hreflang = targetLang;
    quick.textContent = targetLang.toUpperCase();
    quick.setAttribute('aria-label', targetLang === 'en' ? 'Switch to English' : 'Cambiar a Español');
    bar.insertBefore(quick, nav);
  }
  bar.insertBefore(btn, nav);
  const setOpen = (open) => {
    bar.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.innerHTML = open ? closeIcon : openIcon;
  };
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(!bar.classList.contains('nav-open'));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', (e) => { if (!bar.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
});

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.back-to-top')) return;
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Back to top' : 'Volver arriba');
  topBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>';
  document.body.appendChild(topBtn);
  const toggleTop = () => topBtn.classList.toggle('show', window.scrollY > 320);
  window.addEventListener('scroll', toggleTop, { passive: true });
  toggleTop();
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});

(() => {
  const saved = localStorage.getItem('tunermac-theme');
  if (saved === 'light') document.documentElement.setAttribute('data-theme', 'light');
  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('header .bar');
    if (!bar || bar.querySelector('.theme-toggle')) return;
    const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/></svg>';
    const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    const sync = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      btn.innerHTML = isLight ? moon : sun;
      btn.setAttribute('aria-label', document.documentElement.lang === 'en'
        ? (isLight ? 'Switch to dark mode' : 'Switch to light mode')
        : (isLight ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'));
    };
    sync();
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (next === 'light') document.documentElement.setAttribute('data-theme', 'light');
      else document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('tunermac-theme', next);
      sync();
    });
    const navToggle = bar.querySelector('.nav-toggle');
    if (navToggle) bar.insertBefore(btn, navToggle);
    else bar.appendChild(btn);
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  const mon = document.getElementById('hero-monitor');
  if (!mon) return;
  const tabs = mon.querySelectorAll('.hero-tab');
  const slides = mon.querySelectorAll('.hero-slide');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const target = tab.dataset.target;
    tabs.forEach(t => t.classList.toggle('active', t === tab));
    slides.forEach(s => {
      const on = s.dataset.slide === target;
      s.classList.toggle('active', on);
      if (s.tagName === 'VIDEO') { if (on) s.play().catch(() => {}); else s.pause(); }
    });
  }));
});

document.addEventListener('DOMContentLoaded', () => {
  const car = document.querySelector('.android-carousel');
  if (!car) return;
  const step = () => Math.max(car.clientWidth, 240);
  const wrap = car.closest('.android-carousel-wrap');
  const btns = wrap ? wrap.querySelectorAll('.android-carousel-btn') : [];
  let paused = false;
  const pause = () => { paused = true; };
  car.addEventListener('touchstart', pause, { passive: true });
  car.addEventListener('pointerdown', pause, { passive: true });
  btns.forEach((b, i) => {
    b.onclick = () => {
      pause();
      const maxScroll = car.scrollWidth - car.clientWidth;
      if (i === 0) {
        if (car.scrollLeft <= 10) car.scrollTo({ left: maxScroll, behavior: 'smooth' });
        else car.scrollBy({ left: -step(), behavior: 'smooth' });
      } else {
        if (car.scrollLeft >= maxScroll - 10) car.scrollTo({ left: 0, behavior: 'smooth' });
        else car.scrollBy({ left: step(), behavior: 'smooth' });
      }
    };
  });
  setInterval(() => {
    if (paused || window.innerWidth > 1024) return;
    const maxScroll = car.scrollWidth - car.clientWidth;
    if (maxScroll <= 10) return;
    if (car.scrollLeft >= maxScroll - 10) car.scrollTo({ left: 0, behavior: 'smooth' });
    else car.scrollBy({ left: step(), behavior: 'smooth' });
  }, 3800);
});

document.addEventListener('DOMContentLoaded', () => {
  const videos = Array.from(document.querySelectorAll('video[autoplay]'));
  if (!videos.length) return;
  const tryPlay = (v) => {
    if (v.dataset.userPaused === '1') return;
    v.muted = true;
    v.playsInline = true;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  };
  videos.forEach((v) => {
    v.addEventListener('pause', () => { if (!v.ended && v.currentTime > 0.2) v.dataset.userPaused = '1'; });
    v.addEventListener('play', () => { delete v.dataset.userPaused; });
    tryPlay(v);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) tryPlay(e.target); });
    }, { threshold: 0.15 });
    videos.forEach((v) => io.observe(v));
  }
});
