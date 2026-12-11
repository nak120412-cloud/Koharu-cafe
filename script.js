const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
const compactLayout = window.matchMedia('(max-width: 700px)');

function setNavigation(open) {
  navToggle.hidden = !compactLayout.matches;
  nav.hidden = compactLayout.matches && !open;
  navToggle.setAttribute('aria-expanded', String(compactLayout.matches && open));
}

setNavigation(false);
compactLayout.addEventListener('change', () => setNavigation(false));
navToggle.addEventListener('click', () => setNavigation(nav.hidden));
nav.addEventListener('click', (event) => {
  if (compactLayout.matches && event.target.closest('a')) {
    const destination = document.querySelector(event.target.closest('a').hash);
    destination.setAttribute('tabindex', '-1');
    destination.focus({ preventScroll: true });
    setNavigation(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setNavigation(false);
    navToggle.focus();
  }
});

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('awaiting-reveal');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-reveal]').forEach((element) => {
    element.classList.add('awaiting-reveal');
    revealObserver.observe(element);
  });
}
