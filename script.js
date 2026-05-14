// Shared site script: theme, smooth scroll, scroll-spy nav, fade-ins, counters
(function () {
  // -------- Theme --------
  const root = document.documentElement;
  const saved = localStorage.getItem('mf-theme');
  if (saved) root.setAttribute('data-theme', saved);

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.theme-toggle');
    if (!btn) return;
    const cur = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    if (next === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    localStorage.setItem('mf-theme', next);
  });

  // -------- Fade-in on scroll --------
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

    // -------- Animated counters --------
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseFloat(el.dataset.count);
        const dur = 1400;
        const start = performance.now();
        const ease = t => 1 - Math.pow(1 - t, 3);
        function frame(now) {
          const t = Math.min(1, (now - start) / dur);
          const v = Math.round(target * ease(t));
          el.textContent = v;
          if (t < 1) requestAnimationFrame(frame);
          else el.textContent = target;
        }
        requestAnimationFrame(frame);
        counterObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));
  });
})();
