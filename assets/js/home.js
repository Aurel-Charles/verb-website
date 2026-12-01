// Accueil : menu qui apparaît après l'intro + repère de section (points à droite).
export function initHome() {
  const root = document.querySelector('[data-sections]');
  if (!root) return;

  const body = document.body;
  const sections = [...root.querySelectorAll('[data-section]')];
  const dotsNav = root.querySelector('.section-dots');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const dots = sections.map((section, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'h-2 w-2 rounded-full bg-muted/40 transition-all hover:bg-cream';
    b.setAttribute('aria-label', section.getAttribute('aria-label') || section.querySelector('h2')?.textContent || `${i + 1}`);
    b.addEventListener('click', () => {
      section.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
    });
    dotsNav?.appendChild(b);
    return b;
  });
  dotsNav?.classList.add('md:flex');

  let ticking = false;
  function update() {
    ticking = false;
    const vh = window.innerHeight;
    body.classList.toggle('past-intro', window.scrollY > vh * 0.6);

    // Point actif = section qui occupe le milieu de l'écran
    const mid = vh / 2;
    sections.forEach((section, i) => {
      const r = section.getBoundingClientRect();
      const active = r.top <= mid && r.bottom > mid;
      dots[i].classList.toggle('!bg-gold', active);
      dots[i].classList.toggle('h-6', active);
      if (active) dots[i].setAttribute('aria-current', 'step');
      else dots[i].removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}
