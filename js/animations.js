/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   Uses IntersectionObserver with reduced-motion respect and safe fallback
   ========================================================================== */

export function initAnimations() {
  const revealEls = document.querySelectorAll('.reveal-item:not(.is-revealed)');
  if (!revealEls.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.getAttribute('data-delay')) || 0;
        if (delay > 0) {
          el.style.transitionDelay = `${delay}ms`;
        }
        el.classList.add('is-revealed');
        obs.unobserve(el);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}
