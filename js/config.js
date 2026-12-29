/* ==========================================================================
   CENTRALIZED PORTFOLIO CONFIGURATION
   Edit this single file to update teacher details, philosophy, expertise,
   experience, qualifications, achievements, methodology, courses, resources,
   testimonials, FAQ, and contact information.
   Replace all [Placeholder] values with verified client info before launch.
   ========================================================================== */

export const SITE_CONFIG = {
  brand: {
    wordmark: 'Preeti',
    fullName: 'Preeti [Last Name]',
    roleTitle: 'Educator & Academic Mentor',
    statusBadge: 'Educator | Academic Mentor & Curriculum Designer',
    heroSplitLeft: 'PRE',
    heroSplitRight: 'ETI',
    tagline: 'Making Complex Concepts Simple.',
    heroLead:
      'Helping students build strong conceptual foundations through structured learning, practical explanations, and dedicated academic guidance.',
    portrait: 'assets/images/teacher/preeti-portrait.jpg',
    portraitAlt: 'Portrait of Preeti, Educator and Academic Mentor',
    location: '[City, State, India]',
    yearsExperience: '[X+ Years — Update]',
    teachingMode: '[Online & Offline / Hybrid — Update]',
    languages: '[English, Hindi — Update]',
  },

  contact: {
    email: 'preeti.educator@example.com',
    phone: '+91 00000 00000',
    whatsappNumber: '', // Example: '919876543210' (leave blank until confirmed)
    whatsappDisplay: '[Add WhatsApp Number]',
    availabilityNote: 'Placeholder contact details — update in js/config.js before publishing.',
    formEndpoint: '', // Configure a real form backend (e.g. Formspree / Netlify Forms / custom API)
    consultationEnabled: false, // Set true and add consultationUrl when booking is active
    consultationUrl: '',
    socials: [
      { label: 'YouTube', url: '', icon: 'youtube' },
      { label: 'Instagram', url: '', icon: 'instagram' },
      { label: 'LinkedIn', url: '', icon: 'linkedin' },
      { label: 'Telegram', url: '', icon: 'send' },
    ],
  },

  about: {
    heading: 'Guiding Students With Clarity & Patience',
    paragraphs: [
      'Replace this biography in js/config.js with Preeti’s authentic teaching journey, classroom background, and what inspires her work with students. Highlight the grade levels, boards, or academic foundations she specializes in.',
      'This portfolio brings together teaching methodology, academic experience, subject expertise, and optional free study resources in one calm, organized space — helping students and parents understand the learning approach clearly.',
    ],
    pillarsTitle: 'Core Teaching Values',
    pillars: [
      { label: 'Concept Clarity', icon: 'lightbulb' },
      { label: 'Structured Practice', icon: 'layers' },
      { label: 'Student Mentorship', icon: 'users' },
      { label: 'Exam Readiness', icon: 'target' },
    ],
  },

  philosophy: [
    {
      title: 'Understanding Over Memorization',
      description: 'Every topic begins with clear intuition and everyday connections so students grasp why concepts work before applying formulas.',
      icon: 'lightbulb',
    },
    {
      title: 'Calm, Structured Progression',
      description: 'Complex syllabi are broken into manageable milestones that keep students steady, organized, and confident throughout the term.',
      icon: 'layers',
    },
    {
      title: 'Individual Attention & Respect',
      description: 'Students learn at different paces; questions are welcomed openly without hesitation so foundational gaps never accumulate.',
      icon: 'users',
    },
    {
      title: 'Consistency & Self-Belief',
      description: 'Regular revision routines and encouraging feedback help learners build independent study habits that last beyond exams.',
      icon: 'compass',
    },
  ],

  skillPanels: [
    {
      title: 'Pedagogy & Classroom Strengths',
      icon: 'sparkles',
      items: [
        { label: 'Concept-First Explanations', icon: 'lightbulb' },
        { label: 'Structured Lesson Plans', icon: 'layers' },
        { label: 'Doubt Resolution', icon: 'message' },
        { label: 'Assessment Blueprinting', icon: 'check' },
        { label: 'Revision Strategies', icon: 'compass' },
        { label: 'Parent-Student Feedback', icon: 'users' },
      ],
    },
    {
      title: 'Academic Delivery & Formats',
      icon: 'monitor',
      items: [
        { label: 'Digital Notes & Guides', icon: 'file' },
        { label: 'Practice Worksheets', icon: 'clipboard' },
        { label: 'Interactive Live Sessions', icon: 'video' },
        { label: 'Progress Check-Ins', icon: 'target' },
      ],
    },
  ],

  subjects: [
    {
      title: '[Subject 1 — Placeholder]',
      description: 'Replace with the primary subject taught, target grade levels, and how topics are broken down step by step.',
      topics: ['[Core Topic A]', '[Core Topic B]', '[Exam Skills]'],
      icon: 'book',
      enquiryLabel: 'Enquiry: [Subject 1]',
    },
    {
      title: '[Subject 2 — Placeholder]',
      description: 'Add syllabus focus, problem-solving routines, and practical real-world connections covered during classes.',
      topics: ['[Core Topic C]', '[Core Topic D]', '[Practice Sets]'],
      icon: 'compass',
      enquiryLabel: 'Enquiry: [Subject 2]',
    },
    {
      title: '[Subject 3 / Foundation — Placeholder]',
      description: 'Highlight foundation tracks, board exam readiness, or skill workshops offered across the academic session.',
      topics: ['[Revision Plan]', '[Mock Analysis]', '[Time Pacing]'],
      icon: 'target',
      enquiryLabel: 'Enquiry: [Subject 3]',
    },
  ],

  experience: [
    {
      role: '[Senior Educator / Subject Faculty — Placeholder]',
      institution: '[School / Institute Name]',
      subject: '[Primary Subject(s) Taught]',
      duration: '[Start Year – Present]',
      badge: 'Current Role Placeholder',
      duties: [
        'Describe curriculum planning, lesson structure, and conceptual teaching methodology.',
        'Replace with actual class levels taught, mentoring responsibilities, or academic coordination.',
        'Include verified responsibilities only — remove placeholder wording before launch.',
      ],
    },
    {
      role: '[Educator / Tutor — Placeholder]',
      institution: '[Previous Institution / Independent Practice]',
      subject: '[Subject(s) & Grade Levels]',
      duration: '[Start Year – End Year]',
      badge: 'Prior Experience',
      duties: [
        'Outline worksheet preparation, doubt-resolution sessions, and parent communication.',
        'Document genuine teaching milestones once confirmed by the client.',
      ],
    },
    {
      role: '[Curriculum / Resource Contributor — Placeholder]',
      institution: '[Academic Initiative / Department]',
      subject: '[Notes & Assessment Design]',
      duration: '[Year – Year]',
      badge: 'Academic Work',
      duties: [
        'Summarize experience creating revision notes, practice banks, or structured test blueprints.',
      ],
    },
  ],

  qualifications: [
    {
      theme: 'navy',
      ribbon: 'Postgraduate',
      emblem: 'graduation',
      level: 'Master’s Degree (Placeholder)',
      degree: '[Degree Name, e.g., M.Sc. / M.A.]',
      specialization: '[Specialization]',
      institution: '[University / College Name]',
      meta: '[Graduation Year] • [Location]',
      status: 'Update Verified Credential',
      pulsing: true,
      captionTitle: '[Postgraduate Qualification]',
      captionMeta: '[Year] • [University Name]',
    },
    {
      theme: 'cream',
      ribbon: 'Education',
      emblem: 'book',
      level: 'Teaching Qualification (Placeholder)',
      degree: '[B.Ed. / Teaching Diploma]',
      specialization: '[Pedagogy / Subject]',
      institution: '[Institution / University]',
      meta: '[Graduation Year] • [Board / Body]',
      status: 'Replace With Verified Info',
      pulsing: false,
      captionTitle: '[Teaching Certification]',
      captionMeta: '[Year] • [Institution]',
    },
    {
      theme: 'teal',
      ribbon: 'Undergraduate',
      emblem: 'award',
      level: 'Bachelor’s Degree (Placeholder)',
      degree: '[Degree Name, e.g., B.Sc. / B.A.]',
      specialization: '[Major Subject]',
      institution: '[College / University Name]',
      meta: '[Graduation Year] • [Location]',
      status: 'Replace With Verified Info',
      pulsing: false,
      captionTitle: '[Undergraduate Qualification]',
      captionMeta: '[Year] • [College Name]',
    },
  ],

  achievements: [
    {
      badge: 'Recognition',
      title: '[Award / Teaching Recognition]',
      meta: '[Awarding Body • Year]',
      description: 'Replace with a verified teaching honor, faculty appreciation award, or institutional recognition.',
    },
    {
      badge: 'Academic Milestone',
      title: '[Published Notes / Material]',
      meta: '[Edition • Year]',
      description: 'Highlight verified study guides, workbooks, workshops, or educational content created for learners.',
    },
    {
      badge: 'Student Success',
      title: '[Verified Student Result]',
      meta: '[Session • Board / Exam]',
      description: 'Add verified cohort highlights or individual milestones only after client confirmation. No fabricated percentages.',
    },
  ],

  methodology: [
    {
      step: '01',
      title: 'Concept-Based Introduction',
      description: 'Begin each chapter with core principles, clear visual explanations, and relatable examples before advancing to complex problems.',
    },
    {
      step: '02',
      title: 'Active Student Engagement',
      description: 'Interactive questions, short concept checks, and guided walkthroughs keep learners actively thinking rather than passively listening.',
    },
    {
      step: '03',
      title: 'Graded Practice & Revision',
      description: 'Structured worksheets progress smoothly from foundational exercises to application-based questions with scheduled recap cycles.',
    },
    {
      step: '04',
      title: 'Dedicated Doubt-Solving',
      description: 'Open doubt-resolution windows ensure questions are addressed patiently so students stay clear and confident before assessments.',
    },
  ],

  courses: [
    {
      badge: 'Foundation Track',
      format: '[Online / Offline]',
      title: '[Core Subject Program — Placeholder]',
      description: 'Comprehensive year-long academic guidance focused on strong conceptual clarity, steady syllabus coverage, and regular revision.',
      objectives: [
        'Build clear step-by-step understanding of fundamental concepts',
        'Complete structured chapter-wise practice and review cycles',
        'Develop organized note-taking and assessment habits',
      ],
      scheduleNote: 'Enquiry-based enrollment — schedules shared directly on request.',
      enquirySubject: 'Program Enquiry: [Core Subject Program]',
    },
    {
      badge: 'Exam Preparation',
      format: '[Small Batch / Guided]',
      title: '[Board & Exam Revision Program — Placeholder]',
      description: 'Focused revision cohort emphasizing structured problem solving, paper-writing clarity, and calm exam-time pacing.',
      objectives: [
        'Consolidate key topics with concise revision frameworks',
        'Practice representative question styles with clear feedback',
        'Strengthen time management and answer presentation',
      ],
      scheduleNote: 'Batches announced per academic session — contact for availability.',
      enquirySubject: 'Program Enquiry: [Board & Exam Revision Program]',
    },
    {
      badge: 'Personalized Mentoring',
      format: '[1-on-1 / Workshop]',
      title: '[Doubt-Solving & Concept Clinic — Placeholder]',
      description: 'Targeted sessions designed to bridge specific topic gaps, strengthen confidence, and clarify challenging chapters quickly.',
      objectives: [
        'Pinpoint recurring conceptual misunderstandings early',
        'Walk through worked examples at the learner’s own pace',
        'Create a practical, realistic self-study roadmap',
      ],
      scheduleNote: 'Flexible slots based on availability — reach out to enquire.',
      enquirySubject: 'Program Enquiry: [Doubt-Solving & Concept Clinic]',
    },
  ],

  freeResources: [
    {
      title: '[Sample Chapter Notes]',
      type: 'Sample Notes',
      description: 'Concise reference notes previewing how chapters are structured clearly. Add a real PDF link in js/config.js to enable download.',
      icon: 'file',
      url: '',
    },
    {
      title: '[Practice Worksheet Set]',
      type: 'Worksheet',
      description: 'Introductory graded questions allowing students to experience the practice progression. Upload and configure the PDF link to share.',
      icon: 'clipboard',
      url: '',
    },
    {
      title: '[Quick Revision Guide]',
      type: 'Revision Guide',
      description: 'One-page summary checklist designed to organize syllabus revision ahead of unit tests and term examinations.',
      icon: 'check',
      url: '',
    },
    {
      title: '[Weekly Study Planner]',
      type: 'Learning Resource',
      description: 'Printable timetable template helping learners plan study blocks, revision cycles, and doubt notes consistently.',
      icon: 'compass',
      url: '',
    },
  ],

  testimonials: [
    {
      quote: '“Demonstration placeholder: Replace this card with a genuine, permission-approved review from a student or parent describing how the teaching helped them.”',
      name: '[Student Name — Demo]',
      course: '[Class / Subject • Replace Before Launch]',
      initials: 'S1',
    },
    {
      quote: '“Demonstration placeholder: Authentic feedback about clarity of notes, regular revision support, or exam preparation confidence belongs here.”',
      name: '[Parent / Student Name — Demo]',
      course: '[Board / Program • Replace Before Launch]',
      initials: 'S2',
    },
    {
      quote: '“Demonstration placeholder: Keep student reviews verified and concise so prospective families see credible, real-world experiences.”',
      name: '[Student Name — Demo]',
      course: '[Batch / Subject • Replace Before Launch]',
      initials: 'S3',
    },
  ],

  faq: [
    {
      question: 'Which classes, boards, or subjects do you teach?',
      answer: 'Placeholder answer: Update js/config.js with the exact grade levels, curriculum boards (e.g., CBSE, ICSE, State, or university foundations), and subjects offered.',
    },
    {
      question: 'Are sessions available online, offline, or in hybrid format?',
      answer: 'Placeholder answer: Confirm whether classes are conducted in person, live online, or both, along with typical batch sizes and weekly schedules.',
    },
    {
      question: 'How are student doubts addressed outside regular classes?',
      answer: 'Placeholder answer: Describe dedicated doubt-clearing windows, messaging hours, or revision check-ins so parents and students know what support is included.',
    },
    {
      question: 'Do students receive notes and practice worksheets?',
      answer: 'Placeholder answer: Clarify how chapter summaries, worksheets, and revision guides are shared with enrolled students during the academic term.',
    },
    {
      question: 'How can parents or students enquire about joining a program?',
      answer: 'Use the enquiry form below or reach out via the configured email or WhatsApp contact once verified details are added. You can also request an academic discussion before enrolling.',
    },
  ],

  legal: {
    privacyTitle: 'Privacy Policy (Template Notice)',
    privacyBody:
      'Replace this template notice with your official Privacy Policy before launch. Clearly state what details are submitted via the contact enquiry form (name, email, phone, subject, message), how inquiries are handled privately, and how students or parents can request removal of their contact details.',
    termsTitle: 'Terms & Conditions (Template Notice)',
    termsBody:
      'Replace this template notice with your official Terms & Conditions before launch. Outline acceptable personal-use terms for free downloadable study resources, session attendance expectations, scheduling policies, and copyright ownership of original teaching materials.',
  },
};
