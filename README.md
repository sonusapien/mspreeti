# Preeti — Educator & Academic Mentor Portfolio

A clean, responsive, modular teacher portfolio website built with **HTML5, CSS3 (Flexbox, Grid, Custom Properties), and Vanilla ES6+ JavaScript** — with zero frameworks and no e-commerce/store bloat.

Its layout preserves the light editorial rhythm inspired by `https://sonusapien.github.io/portfolio/` using a refined **White + Deep Plum** brand palette (`#FFFFFF` dominant canvas, `#612753` primary plum, `#48203F` / `#38182F` dark accents, `#FAF6F9` / `#F4EDF2` pale plum highlights, `#E9E1E8` borders, `#241D23` main text, `#766D75` muted text, `Outfit` + `Plus Jakarta Sans` typography).

---

## Project Structure

```text
.
├── index.html               # Complete teacher portfolio website
├── 404.html                 # Branded 404 fallback page
├── robots.txt               # Search engine directives (update domain before launch)
├── sitemap.xml              # Sitemap template (update domain before launch)
├── .gitignore
├── README.md
│
├── css/
│   ├── variables.css        # Centralized White + Deep Plum design tokens
│   ├── global.css           # Reset, typography, buttons, badges, forms, modals
│   ├── header.css           # Fixed frosted header, pill nav, Enquiry CTA, mobile menu
│   ├── hero.css             # Grid hero, floating pale plum pills, split word & portrait
│   ├── sections.css         # Section layouts (About, Philosophy, FAQ, Contact, 404)
│   ├── cards.css            # Reusable cards (meta, pillars, 3D books, courses, resources)
│   ├── footer.css           # Deep plum #612753 footer & back-to-top button
│   ├── animations.css       # Subtle keyframes, scroll reveals & reduced-motion support
│   └── responsive.css       # Breakpoints from 1920px down to 360px
│
├── js/
│   ├── config.js            # Single source of truth for all editable teacher content
│   ├── main.js              # Portfolio hydration, FAQ accordion, enquiry pre-fill & form
│   ├── navigation.js        # Header scroll state, scrollspy, mobile menu & legal modals
│   ├── animations.js        # IntersectionObserver scroll reveal controller
│   ├── validation.js        # Accessible client-side enquiry form validation
│   └── utilities.js         # HTML escaping, modal helper & inline SVG icon registry
│
└── assets/
    ├── images/
    │   ├── teacher/         # preeti-portrait.jpg
    │   ├── testimonials/    # Optional verified student/parent photos
    │   ├── banners/         # Optional banners
    │   └── icons/           # Optional custom icons
    ├── fonts/               # Optional self-hosted font files
    └── logo/
        └── favicon.svg
```

---

## Homepage Sections

1. Header & Navigation (`Home`, `About`, `Expertise`, `Experience`, `Achievements`, `Resources`, `Contact`)
2. Hero Section (`PRE` / portrait / `ETI` split stage)
3. About Me (profile meta card + biography + core values)
4. Teaching Philosophy
5. Subjects & Expertise (capability panels + subject cards with Enquiry CTAs)
6. Teaching Experience (timeline)
7. Qualifications & Education (3D book-cover dossiers)
8. Achievements & Student Success
9. Teaching Methodology (4-step cycle)
10. Courses & Programs (enquiry-based program cards — no purchasing/checkout)
11. Educational Resources (free downloadable materials when configured)
12. Student Feedback (clearly labeled demo placeholders)
13. Frequently Asked Questions (accessible accordion)
14. Contact & Enquiry (validated form, email, WhatsApp, optional consultation & social links)
15. Footer (`#612753` deep plum with Privacy Policy & Terms modals)

---

## How to Run Locally

Because the site uses ES6 modules (`type="module"`), serve it over HTTP rather than opening `index.html` via `file://`:

```bash
python -m http.server 8765
```

Then open `http://localhost:8765/`.

---

## How to Customize

Open **`js/config.js`** to update all portfolio content in one place:
- **Brand & Portrait:** `brand` (name, wordmark, role, location, experience, portrait path).
- **Contact & Socials:** `contact` (`email`, `phone`, `whatsappNumber`, `formEndpoint`, optional `consultationEnabled` / `consultationUrl`, and social URLs).
- **Sections:** `about`, `philosophy`, `skillPanels`, `subjects`, `experience`, `qualifications`, `achievements`, `methodology`, `courses`, `freeResources`, `testimonials`, `faq`, and `legal`.

Also update static `<title>` and `<meta>` tags in `index.html` if changing the display name or tagline for SEO.

> **Important:** Contact form client-side validation is active, and messages are **never** falsely reported as sent until a real form service or backend API endpoint is configured in `contact.formEndpoint` and wired inside `js/main.js`. Free resource download links appear automatically once real PDF URLs are added to `freeResources[].url`.
