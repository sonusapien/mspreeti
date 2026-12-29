/* ==========================================================================
   MAIN PORTFOLIO BOOTSTRAPPER
   Hydrates shared chrome and all portfolio sections from SITE_CONFIG.
   ========================================================================== */

import { SITE_CONFIG } from './config.js';
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { validateFormRules, attachLiveValidation } from './validation.js';
import { escapeHtml, getIcon, openInfoModal } from './utilities.js';

function hydrateSharedBrand() {
  document.querySelectorAll('[data-brand-wordmark]').forEach((el) => {
    el.textContent = SITE_CONFIG.brand.wordmark;
  });
  document.querySelectorAll('[data-brand-full]').forEach((el) => {
    el.textContent = SITE_CONFIG.brand.fullName;
  });
  document.querySelectorAll('[data-brand-role]').forEach((el) => {
    el.textContent = SITE_CONFIG.brand.roleTitle;
  });
  document.querySelectorAll('[data-contact-email]').forEach((el) => {
    el.textContent = SITE_CONFIG.contact.email;
    if (el.tagName === 'A') el.href = `mailto:${SITE_CONFIG.contact.email}`;
  });
  document.querySelectorAll('[data-contact-email-btn]').forEach((el) => {
    if (el.tagName === 'A') el.href = `mailto:${SITE_CONFIG.contact.email}`;
  });
  document.querySelectorAll('[data-contact-phone]').forEach((el) => {
    el.textContent = SITE_CONFIG.contact.phone;
    if (el.tagName === 'A') el.href = `tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`;
  });
  document.querySelectorAll('[data-contact-location]').forEach((el) => {
    el.textContent = SITE_CONFIG.brand.location;
  });
}

function prefillEnquirySubject(subjectText) {
  const subjectInput = document.getElementById('cf-subject');
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (subjectInput) {
    subjectInput.value = subjectText;
    window.setTimeout(() => subjectInput.focus(), 420);
  }
}

function initHomePage() {
  if (!document.getElementById('hero-section')) return;

  // 1. About Meta Card & Narrative
  const metaList = document.getElementById('about-meta-list');
  if (metaList) {
    const metaRows = [
      { label: 'Full Name', value: SITE_CONFIG.brand.fullName, icon: 'users' },
      { label: 'Experience', value: SITE_CONFIG.brand.yearsExperience, icon: 'award' },
      { label: 'Teaching Mode', value: SITE_CONFIG.brand.teachingMode, icon: 'video' },
      { label: 'Location', value: SITE_CONFIG.brand.location, icon: 'mapPin' },
    ];
    metaList.innerHTML = metaRows
      .map(
        (r) => `
      <li class="meta-item">
        <span class="icon-bubble is-round is-sky" style="width:40px;height:40px;" aria-hidden="true">${getIcon(r.icon)}</span>
        <div>
          <div class="meta-label">${escapeHtml(r.label)}</div>
          <div class="meta-value">${escapeHtml(r.value)}</div>
        </div>
      </li>
    `
      )
      .join('');
  }

  const aboutNarrative = document.getElementById('about-narrative');
  if (aboutNarrative) {
    aboutNarrative.innerHTML = `
      <h3>${escapeHtml(SITE_CONFIG.about.heading)}</h3>
      ${SITE_CONFIG.about.paragraphs.map((p) => `<p class="about-paragraph">${escapeHtml(p)}</p>`).join('')}
      <div class="about-pillars-wrap">
        <h4 class="about-pillars-title">${escapeHtml(SITE_CONFIG.about.pillarsTitle)}</h4>
        <div class="pillars-grid">
          ${SITE_CONFIG.about.pillars
            .map(
              (pillar) => `
            <div class="pillar-card">
              <span class="icon-bubble is-round is-sky" style="width:42px;height:42px;" aria-hidden="true">${getIcon(pillar.icon)}</span>
              <span>${escapeHtml(pillar.label)}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  // 2. Teaching Philosophy
  const philosophyGrid = document.getElementById('philosophy-grid');
  if (philosophyGrid) {
    philosophyGrid.innerHTML = SITE_CONFIG.philosophy
      .map(
        (item, idx) => `
      <article class="card card-hover philosophy-card reveal-item" data-delay="${idx * 70}">
        <span class="icon-bubble is-sky" aria-hidden="true">${getIcon(item.icon)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `
      )
      .join('');
  }

  // 3. Subjects & Expertise
  const skillPanels = document.getElementById('skills-panels-grid');
  if (skillPanels) {
    skillPanels.innerHTML = SITE_CONFIG.skillPanels
      .map(
        (panel, idx) => `
      <div class="card skill-panel reveal-item" data-delay="${idx * 80}">
        <div class="skill-panel-header">
          <span class="icon-bubble is-sky" aria-hidden="true">${getIcon(panel.icon)}</span>
          <h3>${escapeHtml(panel.title)}</h3>
        </div>
        <div class="skill-chips-grid">
          ${panel.items
            .map(
              (chip) => `
            <div class="skill-chip">
              ${getIcon(chip.icon)}
              <span>${escapeHtml(chip.label)}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `
      )
      .join('');
  }

  const subjectsGrid = document.getElementById('subjects-grid');
  if (subjectsGrid) {
    subjectsGrid.innerHTML = SITE_CONFIG.subjects
      .map(
        (sub, idx) => `
      <article class="card card-hover subject-card reveal-item" data-delay="${idx * 80}">
        <span class="icon-bubble is-sky" aria-hidden="true">${getIcon(sub.icon)}</span>
        <h3>${escapeHtml(sub.title)}</h3>
        <p>${escapeHtml(sub.description)}</p>
        <div class="topic-tags">
          ${sub.topics.map((t) => `<span class="topic-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="subject-card-cta">
          <button type="button" class="btn btn-tertiary btn-sm" data-enquire-subject="${escapeHtml(sub.enquiryLabel)}">
            Enquire Now ${getIcon('arrowRight')}
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  // 4. Teaching Experience Timeline
  const expList = document.getElementById('experience-list');
  if (expList) {
    expList.innerHTML = SITE_CONFIG.experience
      .map(
        (item, idx) => `
      <article class="experience-item reveal-item" data-delay="${idx * 80}">
        <span class="experience-node" aria-hidden="true"></span>
        <div class="card card-hover experience-card">
          <div class="experience-card-top">
            <div>
              <h3 class="experience-role">${escapeHtml(item.role)}</h3>
              <div class="experience-org">${escapeHtml(item.institution)} &bull; ${escapeHtml(item.subject)}</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <span class="badge badge-sky">${escapeHtml(item.badge)}</span>
              <span class="text-light" style="font-size:0.84rem;font-weight:600;">${escapeHtml(item.duration)}</span>
            </div>
          </div>
          <ul class="experience-duties">
            ${item.duties.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
          </ul>
        </div>
      </article>
    `
      )
      .join('');
  }

  // 5. Qualifications (3D Book Dossiers)
  const booksGrid = document.getElementById('qualifications-grid');
  if (booksGrid) {
    booksGrid.innerHTML = SITE_CONFIG.qualifications
      .map(
        (q, idx) => `
      <article class="book-item reveal-item" data-delay="${idx * 90}">
        <div class="book-cover book-cover--${escapeHtml(q.theme)}">
          <span class="book-ribbon">${escapeHtml(q.ribbon)}</span>
          <div class="book-emblem" aria-hidden="true">${getIcon(q.emblem)}</div>
          <div class="book-label">${escapeHtml(q.level)}</div>
          <h3 class="book-degree">${escapeHtml(q.degree)}</h3>
          <div class="book-spec">${escapeHtml(q.specialization)}</div>
          <div class="book-rule" aria-hidden="true"></div>
          <div class="book-institution">${escapeHtml(q.institution)}</div>
          <div class="book-meta">${escapeHtml(q.meta)}</div>
          <div class="book-status">
            <span class="status-dot ${q.pulsing ? 'is-pulsing' : ''}" aria-hidden="true"></span>
            <span>${escapeHtml(q.status)}</span>
          </div>
        </div>
        <h4 class="book-caption-title">${escapeHtml(q.captionTitle)}</h4>
        <div class="book-caption-meta">${escapeHtml(q.captionMeta)}</div>
      </article>
    `
      )
      .join('');
  }

  // 6. Achievements
  const achGrid = document.getElementById('achievements-grid');
  if (achGrid) {
    achGrid.innerHTML = SITE_CONFIG.achievements
      .map(
        (ach, idx) => `
      <article class="card card-hover achievement-card reveal-item" data-delay="${idx * 80}">
        <div><span class="badge badge-sky">${escapeHtml(ach.badge)}</span></div>
        <h3>${escapeHtml(ach.title)}</h3>
        <div class="achievement-meta">${escapeHtml(ach.meta)}</div>
        <p>${escapeHtml(ach.description)}</p>
      </article>
    `
      )
      .join('');
  }

  // 7. Teaching Methodology
  const methodGrid = document.getElementById('methodology-grid');
  if (methodGrid) {
    methodGrid.innerHTML = SITE_CONFIG.methodology
      .map(
        (m, idx) => `
      <article class="card card-hover method-card reveal-item" data-delay="${idx * 70}">
        <span class="method-step">${escapeHtml(m.step)}</span>
        <h3>${escapeHtml(m.title)}</h3>
        <p>${escapeHtml(m.description)}</p>
      </article>
    `
      )
      .join('');
  }

  // 8. Courses & Programs (Enquiry Only)
  const coursesGrid = document.getElementById('courses-grid');
  if (coursesGrid) {
    coursesGrid.innerHTML = SITE_CONFIG.courses
      .map(
        (c, idx) => `
      <article class="card card-hover course-card reveal-item" data-delay="${idx * 80}">
        <div class="course-card-top">
          <span class="badge badge-sky">${escapeHtml(c.badge)}</span>
          <span class="text-light" style="font-size:0.8rem;font-weight:600;">${escapeHtml(c.format)}</span>
        </div>
        <h3>${escapeHtml(c.title)}</h3>
        <p class="course-card-desc">${escapeHtml(c.description)}</p>
        <ul class="course-objectives">
          ${c.objectives.map((obj) => `<li>${getIcon('checkCircle')}<span>${escapeHtml(obj)}</span></li>`).join('')}
        </ul>
        <div class="course-card-footer">
          <p class="course-meta-note">${escapeHtml(c.scheduleNote)}</p>
          <button type="button" class="btn btn-primary btn-sm btn-block" data-enquire-subject="${escapeHtml(c.enquirySubject)}">
            <span>Enquire About Program</span>
            ${getIcon('arrowRight')}
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  // Wire all enquiry pre-fill buttons (Subjects & Courses)
  document.querySelectorAll('[data-enquire-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefillEnquirySubject(btn.getAttribute('data-enquire-subject'));
    });
  });

  // 9. Educational Resources (Free Study Materials — only download when URL configured)
  const resGrid = document.getElementById('free-resources-grid');
  if (resGrid) {
    resGrid.innerHTML = SITE_CONFIG.freeResources
      .map(
        (res, idx) => `
      <article class="card card-hover resource-card reveal-item" data-delay="${idx * 70}">
        <div class="resource-meta">
          <span class="icon-bubble is-sky" style="width:40px;height:40px;border-radius:12px;" aria-hidden="true">${getIcon(res.icon)}</span>
          <span class="badge badge-sky">${escapeHtml(res.type)}</span>
        </div>
        <h3>${escapeHtml(res.title)}</h3>
        <p>${escapeHtml(res.description)}</p>
        ${
          res.url
            ? `<a class="btn btn-secondary btn-sm btn-block" href="${escapeHtml(res.url)}" download>${getIcon('download')}<span>Download PDF</span></a>`
            : `<button type="button" class="btn btn-outline btn-sm btn-block" data-placeholder-resource="${escapeHtml(res.title)}">${getIcon('file')}<span>Resource Slot</span></button>`
        }
      </article>
    `
      )
      .join('');

    resGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-placeholder-resource]');
      if (!btn) return;
      openInfoModal(
        'Free Resource Not Uploaded Yet',
        `“${btn.getAttribute('data-placeholder-resource')}” is a placeholder slot. Add your verified PDF into assets/ and configure its link in js/config.js (freeResources[].url) to show a direct Download button.`
      );
    });
  }

  // 10. Student Testimonials (Clearly Marked Demo)
  const testGrid = document.getElementById('testimonials-grid');
  if (testGrid) {
    testGrid.innerHTML = SITE_CONFIG.testimonials
      .map(
        (t, idx) => `
      <article class="card card-hover testimonial-card reveal-item" data-delay="${idx * 80}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
          <span class="testimonial-quote-mark" aria-hidden="true">&ldquo;</span>
          <span class="badge badge-amber">Demo Placeholder</span>
        </div>
        <p class="testimonial-text">${escapeHtml(t.quote)}</p>
        <div class="testimonial-footer">
          <span class="testimonial-avatar" aria-hidden="true">${escapeHtml(t.initials)}</span>
          <div>
            <div class="testimonial-name">${escapeHtml(t.name)}</div>
            <div class="testimonial-course">${escapeHtml(t.course)}</div>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  // 11. FAQ Accordion
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.innerHTML = SITE_CONFIG.faq
      .map(
        (item, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
          <span>${escapeHtml(item.question)}</span>
          <span class="faq-icon" aria-hidden="true">${getIcon('plus')}</span>
        </button>
        <div id="faq-panel-${idx}" class="faq-panel" role="region">
          <div class="faq-answer">${escapeHtml(item.answer)}</div>
        </div>
      </div>
    `
      )
      .join('');

    const syncHeights = () => {
      faqList.querySelectorAll('.faq-item').forEach((item) => {
        const panel = item.querySelector('.faq-panel');
        if (!panel) return;
        panel.style.maxHeight = item.classList.contains('is-open') ? `${panel.scrollHeight}px` : '0px';
      });
    };
    syncHeights();
    window.addEventListener('resize', syncHeights);

    faqList.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const currentItem = trigger.closest('.faq-item');
        const wasOpen = currentItem.classList.contains('is-open');

        faqList.querySelectorAll('.faq-item').forEach((item) => {
          item.classList.remove('is-open');
          item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          currentItem.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
        syncHeights();
      });
    });
  }

  // 12. Contact WhatsApp, Consultation & Social Links
  const waBtn = document.getElementById('contact-whatsapp-btn');
  if (waBtn) {
    waBtn.addEventListener('click', (e) => {
      if (!SITE_CONFIG.contact.whatsappNumber) {
        e.preventDefault();
        openInfoModal(
          'WhatsApp Link Not Configured',
          'Add the verified WhatsApp number inside js/config.js (contact.whatsappNumber) to enable direct WhatsApp enquiries.'
        );
      } else {
        waBtn.href = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`;
      }
    });
  }

  const consultBtn = document.getElementById('contact-consult-btn');
  if (consultBtn) {
    if (SITE_CONFIG.contact.consultationEnabled && SITE_CONFIG.contact.consultationUrl) {
      consultBtn.href = SITE_CONFIG.contact.consultationUrl;
      consultBtn.target = '_blank';
      consultBtn.rel = 'noopener noreferrer';
    } else {
      consultBtn.remove();
    }
  }

  const socialContainer = document.getElementById('contact-social-row');
  if (socialContainer) {
    socialContainer.innerHTML = SITE_CONFIG.contact.socials
      .map((s) =>
        s.url
          ? `<a class="social-pill" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${getIcon(s.icon)}<span>${escapeHtml(s.label)}</span></a>`
          : `<button type="button" class="social-pill" data-unconfigured-social="${escapeHtml(s.label)}">${getIcon(s.icon)}<span>${escapeHtml(s.label)}</span></button>`
      )
      .join('');

    socialContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-unconfigured-social]');
      if (!btn) return;
      openInfoModal(
        `${btn.getAttribute('data-unconfigured-social')} Profile Not Configured`,
        'Add the verified social profile URL inside js/config.js (contact.socials) to activate this link.'
      );
    });
  }

  // 13. Contact Enquiry Form Validation (HONEST — no fake email delivery claim)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const statusBox = document.getElementById('contact-form-status');
    const rules = [
      { name: 'name', rules: { required: true, minLength: 2, requiredMessage: 'Please enter your name.' } },
      { name: 'email', rules: { required: true, email: true, requiredMessage: 'Please enter your email address.' } },
      { name: 'phone', rules: { required: true, phone: true, requiredMessage: 'Please enter a valid phone number.' } },
      { name: 'subject', rules: { required: true, minLength: 3, requiredMessage: 'Please enter a subject or program.' } },
      { name: 'message', rules: { required: true, minLength: 10, requiredMessage: 'Please write at least 10 characters in your message.' } },
    ];
    attachLiveValidation(contactForm, rules);

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (statusBox) {
        statusBox.className = 'form-status';
        statusBox.textContent = '';
      }

      if (!validateFormRules(contactForm, rules)) return;

      if (!SITE_CONFIG.contact.formEndpoint) {
        if (statusBox) {
          statusBox.className = 'form-status is-visible is-warning';
          statusBox.innerHTML =
            '<strong>Validation Passed — Backend Not Configured:</strong> This enquiry was <em>not</em> delivered because no form service or backend API endpoint is configured in <code>js/config.js</code> (<code>contact.formEndpoint</code>). Please use the direct email link beside this form until connected.';
        }
        return;
      }

      if (statusBox) {
        statusBox.className = 'form-status is-visible is-info';
        statusBox.textContent = 'Form endpoint is configured. Connect the POST submission handler in js/main.js to deliver messages.';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateSharedBrand();
  initNavigation();
  if ((document.body.dataset.page || '') === 'home') {
    initHomePage();
  }
  initAnimations();
});
