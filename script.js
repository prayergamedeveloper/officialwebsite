// Prayer Game Developer — site interactions

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');

  const onScroll = () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const langToggle = document.getElementById('langToggle');
  const langMenu = document.getElementById('langMenu');

  if (langToggle && langMenu) {
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu.classList.toggle('open');
    });
    document.addEventListener('click', () => langMenu.classList.remove('open'));
  }

  const animatedElements = document.querySelectorAll('[data-animate]');
  if (animatedElements.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    animatedElements.forEach((el) => observer.observe(el));
  }

  const stage = document.querySelector('.hero-stage');
  if (stage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          stage.style.transform = `translate3d(0, ${window.scrollY * 0.12}px, 0)`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }
});
