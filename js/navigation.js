/* ==========================================================================
   NAVIGATION MODULE
   Fixed header scroll state, active scrollspy, mobile menu drawer & keyboard UX
   ========================================================================== */

import { SITE_CONFIG } from './config.js';
import { openInfoModal } from './utilities.js';

export function initNavigation() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const backdrop = document.getElementById('mobile-backdrop');

  // 1. Scrolled header frosted surface
  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  // 2. Mobile menu drawer
  const setMenuOpen = (open) => {
    if (!toggleBtn || !mobileMenu) return;
    toggleBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    if (backdrop) backdrop.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      const firstLink = mobileMenu.querySelector('a, button');
      if (firstLink) firstLink.focus();
    }
  };

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    if (backdrop) {
      backdrop.addEventListener('click', () => {
        setMenuOpen(false);
        toggleBtn.focus();
      });
    }

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  // 3. Homepage section scrollspy
  const scrollSpySections = document.querySelectorAll('main section[id][data-spy]');
  const navLinks = document.querySelectorAll('[data-nav-spy]');

  if (scrollSpySections.length && navLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('data-nav-spy') === activeId;
            link.classList.toggle('is-active', matches);
            if (matches) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    scrollSpySections.forEach((section) => observer.observe(section));
  }

  // 4. Back-to-top button
  document.querySelectorAll('[data-back-to-top]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // 5. Legal info modals in footer
  document.querySelectorAll('[data-legal-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-legal-modal');
      if (type === 'privacy') {
        openInfoModal(SITE_CONFIG.legal.privacyTitle, SITE_CONFIG.legal.privacyBody);
      } else if (type === 'terms') {
        openInfoModal(SITE_CONFIG.legal.termsTitle, SITE_CONFIG.legal.termsBody);
      }
    });
  });

  // 6. Auto copyright year
  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = currentYear;
  });
}
