// ─── Shared Data ─────────────────────────────────────────────────────────────
// All copy here is derived from PORTFOLIO_CONTENT.md, which in turn comes from
// Byron's CVs. Where a CV fact is still unknown, the field is LEFT EMPTY and the
// templates skip it, rather than guessing. Search for "TOFILL" for the full list.

// ─── Profile ─────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: 'Byron Matsikembare',
  /** Used once on /about and in structured data. */
  fullName: 'Byron Tashinga Matsikembare',
  shortName: 'Byron',
  initials: 'BM',
  title: 'Python Full-Stack Developer',
  eyebrow: 'Python full-stack developer · HIT Computer Science',
  location: 'Harare, Zimbabwe',
  email: 'matsikembareb@gmail.com',
  /** Byron, 11 Nov 2026: show it (contact page, footer, CV, schema). International format so it
   *  dials from abroad; set showPhone to false to hide it everywhere. */
  phone: '+263 78 081 2222',
  showPhone: true,
  /** Byron, 11 Nov 2026: the number takes WhatsApp too, so a WhatsApp link sits next to it. */
  whatsapp: true,
  bio: "I'm an IT systems developer at Die Deutsche Schule Harare, where I build custom software for the school. I work in Flask, Django, FastAPI and React, and I'm studying Computer Science at HIT.",
  /** Cropped from the LinkedIn profile photo, 415x533, EXIF stripped. */
  portrait: '/images/byron-matsikembare-python-developer.webp',
  portraitAlt: 'Byron Matsikembare, Python full-stack developer in Harare',
  openTo: 'graduate developer roles from 2027 (in Zimbabwe or remote), internships, freelance projects and business partnerships',
  social: {
    github: 'https://github.com/Matsikembareb',
    linkedin: 'https://www.linkedin.com/in/byronmatsikembare',
    email: 'mailto:matsikembareb@gmail.com',
  },
};

/** Links for PROFILE.phone: tap to call, or open WhatsApp with a greeting that says where they found him. */
export const PHONE = {
  tel: `tel:${PROFILE.phone.replace(/\s/g, '')}`,
  whatsapp: `https://wa.me/${PROFILE.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hi Byron, I found you on byronmatsikembare.com.')}`,
};

// ─── Projects ────────────────────────────────────────────────────────────────

export interface Project {
  slug: string;
  title: string;
  /** H1 on the case-study page. */
  h1: string;
  tagline: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  /** Tile colour on the homepage (Figma palette; same in both themes). */
  accent: string;
  /** Use dark text on this tile (light tile colours fail WCAG AA with white). */
  tileDarkText?: boolean;
  /** Shorter title for homepage tiles, when the full name is too long. */
  tileTitle?: string;
  /** One or two words under the tile title in the homepage strip. */
  tileKind?: string;
  /** Small meta line under a selected-work tile. */
  tileMeta?: string;
  status: string;
  /** Human-readable date range, omitted when empty. */
  period: string;
  featured: boolean;
  /** false = short card on /projects only, no page of its own. */
  caseStudy: boolean;
  role: string;
  stack: string[];
  /** TOFILL: live URL or repo. Nothing renders while these are empty. */
  url?: string;
  repo?: string;
  /** Button text for `repo`, when it isn't Byron's own ("View the team's code"). */
  repoLabel?: string;
  /** Button text for `url` (default "Visit live site"). */
  urlLabel?: string;
  /** Screenshot (1200×750 WebP, plus a -600 copy) shown on tiles and as the case-study hero. */
  image?: string;
  imageAlt?: string;
  /** CSS object-position for the tile crop (default "left top"). */
  imagePosition?: string;
  /** Square logo shown on the case-study page and tile. */
  logo?: string;
  /** More screenshots, shown under the write-up. */
  gallery?: { src: string; alt: string; caption: string }[];
  /** Illustrated before/after panel (art in src/assets/<slug>/without.svg and with.svg). */
  beforeAfter?: { without: string[]; with: string[] };
  /** A "help me take this further" band with what the project needs, linking to /contact. */
  supportAsk?: { heading: string; body: string; asks: { h: string; body: string }[] };
  /** Show the "support this project" band (needs DONATE_URL in src/config.ts). */
  donate?: boolean;
  /** Show the "star it / contributions welcome" band (needs `repo`). */
  contribute?: boolean;
  /** One line for the printed CV (src/pages/cv.astro). */
  cvLine?: string;
  /** What the project is about, for search engines (JSON-LD `about` and `keywords`). */
  topics?: string[];
  blocks: { h: string; body: string }[];
  relatedPost?: string;
  /** Has its own server-rendered page in src/pages/projects/ (live data), so [slug].astro skips it. */
  livePage?: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: 'family-risk',
    title: 'Family Risk',
    h1: 'Family Risk: rebuilding family trees to predict hereditary disease',
    tagline: 'My HIT 400 capstone: hereditary disease risk from medical-aid records',
    summary:
      'My HIT 400 capstone. It rebuilds family trees from medical-aid records, scores hereditary risk for heart disease, diabetes and breast cancer, and turns it into screening advice for clinicians.',
    metaTitle: 'Family Risk: HIT 400 Capstone on Hereditary Disease Risk',
    metaDescription:
      'Byron Matsikembare’s HIT 400 capstone: family trees rebuilt from medical-aid records to flag hereditary risk of heart disease, diabetes and breast cancer.',
    topics: [
      'HIT 400 capstone', 'Harare Institute of Technology', 'computer science final year project', 'hereditary disease risk',
      'family medical history', 'pedigree reconstruction', 'medical aid records', 'clinical decision support',
      'hypertension', 'type 2 diabetes', 'breast cancer', 'health informatics', 'Zimbabwe',
    ],
    accent: '#2f7d5b',
    tileKind: 'HIT 400 capstone',
    tileMeta: 'Flask · React · PostgreSQL · HIT 400 capstone',
    status: 'Live research prototype',
    // Byron, 11 Nov 2026: his HIT 400 project (private repo hit400-hereditary-edge-monitor, started 12 Oct 2026).
    period: 'Oct 2026 – present',
    featured: true,
    caseStudy: true,
    role: 'Developer and researcher, supervised by Mr Brian Mupini',
    stack: ['Python', 'Flask', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    url: 'https://family-risk.onrender.com',
    urlLabel: 'Open the live demo',
    // Screenshots from a local copy loaded with the project's own synthetic families (fictional people).
    // Designed cover (title + the family tree in a browser window); the raw screens are in the gallery.
    image: '/images/projects/hit400/cover.webp',
    imageAlt: 'Family Risk cover: the HIT 400 capstone title beside a browser window showing a patient’s family tree rebuilt from medical-aid records',
    imagePosition: 'center',
    gallery: [
      {
        src: '/images/projects/hit400/family-tree.webp',
        alt: 'A fictional patient’s family tree rebuilt from records: parents, siblings and children, relatives with a condition shaded, and an uncertain link drawn dashed for the clinician to check',
        caption: 'The family tree, rebuilt from medical-aid links. Relatives with a condition are shaded; the dashed line is an uncertain link for the clinician to confirm.',
      },
      {
        src: '/images/projects/hit400/patient.webp',
        alt: 'A fictional patient’s page: heart attack or stroke risk and type 2 diabetes score, each split into age, things the patient can change and family, beside screening proposals',
        caption: 'Where a patient’s risk comes from, split into age, things they can change and family, with the screening it leads to.',
      },
      {
        src: '/images/projects/hit400/patients.webp',
        alt: 'Patients list with each fictional patient’s number of relatives, family risk bands for heart, blood pressure and diabetes, and family links to check',
        caption: 'The patient list: family risk bands at a glance, and the family links still waiting to be checked.',
      },
      {
        src: '/images/projects/hit400/cohort.webp',
        alt: 'Cohort chart of family-score bands for breast cancer, heart disease, diabetes and high blood pressure',
        caption: 'The cohort view for researchers. Groups smaller than five are hidden.',
      },
    ],
    cvLine: 'HIT 400 capstone: rebuilds family trees from medical-aid records and scores hereditary risk for clinicians. Live demo, synthetic data.',
    relatedPost: 'hit400-family-risk',
    // Byron, 16 Dec 2026: the four kinds of support he's looking for.
    supportAsk: {
      heading: 'Help me take Family Risk further',
      body: 'Family Risk is a student project with a working prototype. To test it in the real world, I’m looking for people who can help.',
      asks: [
        { h: 'Doctors and clinicians', body: 'Try the live demo and tell me what would make it useful in your practice.' },
        { h: 'Medical aids and clinics', body: 'Open to a conversation, or a small pilot with properly protected data.' },
        { h: 'Funding and hardware', body: 'Help with the ESP32 wearable parts and the costs of testing.' },
        { h: 'Mentors and advisors', body: 'People with health-tech, clinical or research experience.' },
      ],
    },
    blocks: [
      {
        h: 'The problem',
        body: 'Family history is one of the strongest signs of who will develop heart disease, diabetes or breast cancer, yet clinics rarely use it between visits. Wearables make it worse: they judge every heartbeat against the same generic limits, whether the wearer is low risk or high risk.',
      },
      {
        h: 'What it does',
        body: 'Medical-aid records already link families: dependants on a member’s plan, and emergency contacts. Family Risk rebuilds family trees from those links, with a confidence on every link and uncertain ones flagged for the clinician to confirm with the patient. It then scores hereditary risk for heart disease and high blood pressure, type 2 diabetes and breast cancer, using established models such as the WHO 2019 risk chart for southern sub-Saharan Africa, FINDRISC and Claus/Gail, and turns each score into screening advice on a clinician dashboard.',
      },
      {
        h: 'The wearable side',
        body: 'For heart risk the plan goes further: personalised, digitally signed heart-rate limits sent to a low-cost ESP32 wearable, which checks resting heart rate only when the wearer is still and alerts even offline. The hardware is still on order, so for now a simulator runs the same logic.',
      },
      {
        h: 'How it’s built',
        body: 'A Flask API (app factory, one blueprint per feature, rules in a separate service layer) over PostgreSQL, and a React and TypeScript dashboard with roles for clinicians, outside reviewers, researchers and admins, plus an audit log of every page opened. Tests run on GitHub Actions, and it is deployed on Render for doctors to try. Sign-in is by invitation, and it holds fictional patients only: it is a research prototype, not a medical device.',
      },
    ],
  },
  {
    slug: 'flask-setup',
    title: 'Flask-Setup',
    h1: 'Flask-Setup: a reusable Flask starter, open sourced',
    tagline: 'Skip the boilerplate, start with the structure',
    summary:
      'An open-source Flask app-factory starter: blueprints, config, migrations, health checks, logging, tests and Docker, wired up and ready.',
    metaTitle: 'Flask-Setup: Open-Source Flask Starter – Case Study',
    metaDescription:
      'My open-source Flask app-factory starter: blueprints, config, migrations, health checks, logging, tests and Docker, with no circular imports.',
    accent: '#0f766e',
    tileKind: 'Open-source starter',
    tileMeta: 'Flask · Docker · Open source',
    status: 'Open source',
    period: 'Jun – Sept 2026',
    featured: true,
    caseStudy: true,
    role: 'Sole author and maintainer',
    stack: ['Python', 'Flask', 'Docker'],
    repo: 'https://github.com/Matsikembareb/flask-setup',
    logo: '/images/projects/flask-setup/logo.svg',
    // Designed cover (11 Nov 2026): the logo plus the project's real folder layout.
    image: '/images/projects/flask-setup/cover.webp',
    imageAlt: 'Flask-Setup cover: the flask logo and a code editor showing the project layout, with app, config, db, modules, utils, tests, migrations, a Dockerfile and docker-compose.yml',
    imagePosition: 'center',
    beforeAfter: {
      without: [
        'Wiring the app factory and config again, by hand',
        'Untangling circular imports',
        'Adding migrations, logging and tests later, if ever',
      ],
      with: [
        'App factory, blueprints and config ready from the start',
        'Migrations, health checks, logging and error handling wired up',
        'Tests and Docker from the first commit',
      ],
    },
    donate: true,
    // Byron, 11 Nov 2026: while donations can't pay out to Zimbabwe, ask for stars and contributors.
    contribute: true,
    cvLine: 'Open-source Flask starter: app factory, blueprints, migrations, logging, tests and Docker, ready to build on.',
    relatedPost: 'flask-vs-django-vs-fastapi',
    blocks: [
      {
        h: 'The problem',
        body: 'Every new Flask project starts the same way: wire up the app factory, settle the config, add migrations, work out why the imports have gone circular. I had written that same scaffolding enough times to want it once, properly.',
      },
      {
        h: 'What it gives you',
        body: 'An app-factory layout with blueprints, config management across environments, database setup with migrations, health-check endpoints, structured error handling and logging, a test suite, and a Dockerfile. The structure is arranged so the circular-import problem does not arise in the first place.',
      },
      {
        h: 'Why open source it',
        body: 'The setup is not specific to anything I am building, so there was no reason to keep it private. It is on GitHub and open to contributors.',
      },
    ],
  },
  {
    slug: 'pricepick',
    title: 'PricePick',
    h1: 'PricePick: a Python web scraping deal aggregator',
    tagline: 'A deal aggregator, and the business plan behind it',
    summary:
      'A group Flask project that scrapes deals from online shops into one place. I wrote its business model and plan, the documentation and the demo site.',
    metaTitle: 'PricePick: Python Web Scraping Deal Aggregator – Case Study',
    metaDescription:
      'PricePick is a group Python web scraping project. I wrote its business model and plan and the documentation, and built the demo site.',
    accent: '#f97316',
    tileKind: 'Deal aggregator',
    tileMeta: 'Business plan · Group project',
    tileDarkText: true,
    status: 'Group project',
    period: 'Sept 2024 – May 2025',
    featured: true,
    caseStudy: true,
    // Byron, 10 Nov 2026: most of the code was his teammates'. His part was the business side.
    role: 'Team member with Percy and John: business model and plan, documentation, presenting and the demo site',
    stack: ['Python', 'Flask'],
    // Byron, 11 Nov 2026: the team's code is on Percy's GitHub. Logo from that repo; screenshots
    // rendered from its templates with the scraped data it ships with (it isn't deployed).
    repo: 'https://github.com/PMagombedze/HIT200API',
    repoLabel: 'View the team’s code',
    cvLine: 'Group deal aggregator that scrapes Zimbabwean online shops. I wrote the business model and plan, the docs and the demo site.',
    logo: '/images/projects/pricepick/logo.webp',
    image: '/images/projects/pricepick/home.webp',
    imageAlt: 'PricePick home page: a product search bar, category links, shop and price filters, and a grid of headphones and other electronics scraped from Zimbabwean online shops',
    gallery: [
      {
        src: '/images/projects/pricepick/sign-in.webp',
        alt: 'PricePick sign-in form with email and password fields and a Google sign-in button',
        caption: 'Sign-in, with email and password or a Google account.',
      },
    ],
    blocks: [
      {
        h: 'What it is',
        body: 'PricePick is a Python web scraping project: a Flask web app that scrapes deals from online shops and gathers them in one place, so shoppers can compare prices without opening a dozen tabs. It was a group project at HIT with Percy and John.',
      },
      {
        h: 'My part',
        body: 'Most of the code was my teammates’ work. My side was the business: I used PricePick as the basis for the business model and business plan in our Technopreneurship course, wrote the project documentation and presented it. I also built a sample website for the scraping demo.',
      },
      {
        h: 'What I learned',
        body: 'Turning an idea and working code into money is not easy. The plan meant simulating how PricePick would perform in the real world, both financially and in demand.',
      },
    ],
  },
  {
    slug: 'cogniadapt',
    title: 'CogniAdapt',
    h1: 'CogniAdapt: an adaptive learning platform on FastAPI',
    tagline: 'AI lessons that adapt to how each student learns',
    summary:
      'An AI learning platform that breaks a topic into a graph of concepts and adapts lessons for students with dyslexia, ADHD or a language barrier.',
    metaTitle: 'CogniAdapt: AI Learning Platform on FastAPI – Case Study',
    metaDescription:
      'CogniAdapt maps a topic into a graph of concepts and adapts lessons for learners with dyslexia, ADHD or language barriers. I worked on its FastAPI backend.',
    accent: '#6b21a8',
    tileKind: 'Learning platform',
    tileMeta: 'FastAPI · Microsoft competition',
    status: 'Team project',
    // Repos created Dec 2025; Byron's backend commits are from Jan 2026 (github.com/CogniAdapt).
    period: 'Dec 2025 – Jan 2026',
    featured: true,
    caseStudy: true,
    role: 'Backend developer, with Brendon on the backend and Vicky on the front end',
    stack: ['Python', 'FastAPI', 'MongoDB', 'Groq', 'Azure OpenAI', 'React'],
    // Byron, 11 Nov 2026: the code is in the CogniAdapt org. Logo from the frontend repo; the
    // screenshot is its landing page, rendered from that repo.
    repo: 'https://github.com/CogniAdapt',
    cvLine: 'AI learning platform for a Microsoft competition. On its FastAPI backend I added Groq and MongoDB, falling back to Azure.',
    logo: '/images/projects/cogniadapt/logo.webp',
    image: '/images/projects/cogniadapt/home.webp',
    imageAlt: 'CogniAdapt landing page: a brain mascot on a trampoline under a graduation cap, the headline "Learn Smarter, Not Harder" and buttons to start learning or watch a demo',
    relatedPost: 'flask-vs-django-vs-fastapi',
    blocks: [
      {
        h: 'What it is',
        body: 'CogniAdapt is an AI learning platform for students with learning differences, such as dyslexia or ADHD, or a language barrier. It breaks a topic into a graph of concepts, each building on the ones before it, and adapts the lessons to the learner. When a student struggles, it steps back to repair the concept they are missing instead of repeating the same lesson. It tracks progress through the graph and can read lessons aloud. We built it for a Microsoft competition.',
      },
      {
        h: 'My part',
        body: 'I worked on the FastAPI backend. I added a second stack alongside the original Azure services: Groq for generating the concept graphs, and MongoDB for storage. Each falls back in turn, Groq to Azure OpenAI and MongoDB to Azure Cosmos DB, then to a mock mode, so the app still starts when a service or key is missing. I also did a security pass, moving secrets out of the code and writing security and deployment guides for the team.',
      },
      {
        h: 'Why FastAPI',
        body: 'The backend is mostly AI calls and database reads, so FastAPI’s async support and automatic API docs fitted well. The front end is React with Tailwind, built by Vicky.',
      },
    ],
  },
  {
    slug: 'scheduleflow',
    title: 'ScheduleFlow',
    h1: 'ScheduleFlow',
    tagline: 'A task management mobile app, built in Java as a course assignment',
    summary: 'A task management mobile app, built in Java as a course assignment.',
    metaTitle: 'ScheduleFlow',
    metaDescription: 'ScheduleFlow, a task management mobile app built in Java by Byron Matsikembare.',
    accent: '#7c3aed',
    tileKind: 'Mobile app',
    tileMeta: 'Java · Course assignment',
    status: 'Course assignment',
    period: '',
    featured: false,
    caseStudy: false,
    role: '',
    stack: ['Java'],
    repo: 'https://github.com/Matsikembareb/Schedule-Flow',
    blocks: [],
  },
  {
    slug: 'word-evangelism-ministries',
    title: 'Word Evangelism Ministries',
    h1: 'Word Evangelism Ministries: a church website the church updates itself',
    tagline: 'A church website the pastor and media team update themselves',
    summary: 'A church website with its own editing dashboard, so the pastor and media team keep it up to date without a developer.',
    metaTitle: 'Word Evangelism Ministries: Church Website, Harare',
    metaDescription: 'The Word Evangelism Ministries website, designed and built by Byron Matsikembare, with a dashboard the church uses to update it.',
    topics: ['church website', 'Payload CMS', 'Next.js', 'content management', 'Harare', 'Zimbabwe'],
    accent: '#7c3aed',
    tileTitle: 'Word Evangelism',
    // Live since 16 Dec 2026 (Byron built it on his own; it replaces the earlier publicity site).
    url: 'https://www.wordevangelism.org.zw',
    tileKind: 'Website',
    tileMeta: 'Next.js · Payload CMS',
    status: 'Live',
    // From the repo's first commit (16 Nov 2026) to launch (16 Dec 2026).
    period: 'Nov – Dec 2026',
    featured: false,
    // Byron, 16 Dec 2026: give it a project page with screenshots.
    caseStudy: true,
    role: 'Designer and developer',
    stack: ['Next.js', 'Payload CMS', 'PostgreSQL', 'Tailwind CSS'],
    urlLabel: 'Visit wordevangelism.org.zw',
    // Screenshots of the live site, 16 Dec 2026.
    image: '/images/projects/word-evangelism/home.webp',
    imageAlt: 'Home page of the Word Evangelism Ministries website: the verse Romans 10:13 over a photo of the pastor preaching, with a short video from a recent service',
    gallery: [
      {
        src: '/images/projects/word-evangelism/about.webp',
        alt: 'The About page: a photo of Rev. P. Shoniwa preaching beside a short introduction to the ministry, with YouTube and Facebook buttons',
        caption: 'The About page. The pastor edits the photo and the church’s story from the dashboard.',
      },
      {
        src: '/images/projects/word-evangelism/mobile.webp',
        alt: 'The home page on a phone: the verse, a short welcome and buttons for upcoming gatherings and WhatsApp',
        caption: 'Built for phones first, since that’s where most visitors come from.',
      },
      {
        src: '/images/projects/word-evangelism/contact.webp',
        alt: 'The Contact page: phone numbers with call and WhatsApp buttons, and the church’s address in Belvedere, Harare with a map button',
        caption: 'Contact details, one tap to call or WhatsApp, and a map link, all edited by the church.',
      },
      {
        src: '/images/projects/word-evangelism/service-times.webp',
        alt: 'The Service times page, explaining that services move between venues and linking to upcoming gatherings',
        caption: 'Service times. The church has no fixed venue, so this page points to the gatherings list.',
      },
    ],
    relatedPost: 'church-website-you-can-update',
    blocks: [
      {
        h: 'What it is',
        body: 'The website for Word Evangelism Ministries, a church in Harare led by Rev. P. Shoniwa. Visitors can see upcoming gatherings, read about the church, watch a short clip from a recent service, and call or WhatsApp the church in one tap.',
      },
      {
        h: 'Updated by the church, not by me',
        body: 'Most church websites go quiet because only the developer can change them. This one has its own dashboard. The pastor and media team each have their own login, and they update events, service times, the home and about pages, contact details and photos themselves. An admin manages who is on the team.',
      },
      {
        h: 'Built around a church with no fixed venue',
        body: 'The church’s services and outreach move between venues, so there are no regular service times to list. Instead, every gathering is an event with its own date, place and photo, and the service times page points people there.',
      },
      {
        h: 'How it’s built',
        body: 'Next.js and Payload CMS in one app, with PostgreSQL on Neon, images on Vercel Blob storage, and Tailwind CSS, hosted on Vercel at wordevangelism.org.zw. Unit, API and browser tests run with Vitest and Playwright. I set up the sitemap and structured data, and added the site to Google Search Console and Bing. I look after the hosting, updates and fixes.',
      },
    ],
  },
  {
    slug: 'pa-engine',
    title: 'pa-engine',
    h1: 'pa-engine: a personal-assistant bot that runs itself every morning',
    tagline: 'Job leads, competitions, deadlines, tasks and a daily briefing, collected while I sleep',
    summary:
      'A Python bot that checks Zimbabwean job boards and competition sites every morning, files what fits into a Google Sheet, keeps a deadlines calendar, syncs my to-dos and emails me one digest.',
    metaTitle: 'pa-engine: Personal-Assistant Automation in Python – Case Study',
    metaDescription:
      'How I built pa-engine: a tested Python bot that scrapes job boards and CTF and hackathon listings daily, with Google Sheets, Calendar and Gmail, and live stats.',
    topics: [
      'web scraping', 'automation', 'GitHub Actions', 'Google Sheets API', 'Google Calendar API', 'Gmail API',
      'OAuth 2.0', 'CTF', 'hackathons', 'Zimbabwe jobs', 'Python', 'least privilege',
    ],
    accent: '#1e3a8a',
    tileKind: 'Automation',
    tileMeta: 'Python · GitHub Actions · Google APIs',
    status: 'Running daily',
    period: 'Dec 2026 – present',
    featured: false,
    caseStudy: true,
    livePage: true,
    role: 'Sole author',
    stack: ['Python', 'SQLite', 'GitHub Actions', 'Google APIs', 'pytest'],
    cvLine: 'Personal-assistant bot: daily job and competition scraping, Google Sheets/Calendar/Gmail with least-privilege OAuth, 390+ offline tests.',
    blocks: [
      {
        h: 'The problem',
        body: 'Job adverts in Zimbabwe are spread over several boards, and student competitions, hackathons and CTFs over a dozen more sites. Checking them by hand every day took time I didn’t have, and I still missed closing dates.',
      },
      {
        h: 'What it does',
        body: 'Every morning at about 06:05 Harare time, GitHub Actions runs it. It reads each source, preferring official APIs and feeds over HTML and respecting robots.txt. It drops duplicates, closed adverts, entry fees and events I can’t enter, then appends what’s left to a Google Sheet. It keeps one all-day calendar event per deadline, with reminders, adds calendar to-dos to my task list and emails me one plain-text digest.',
      },
      {
        h: 'Built to be trusted',
        body: 'It can only write where I said it may: new rows in four sheet tabs, its own “PA deadlines” calendar and one email a day to me. Google enforces that, because it asks for the narrowest permissions there are: it can’t touch my main calendar or email anyone else. Each source is isolated, so one broken site can’t stop the others, and a health check flags any source that keeps failing.',
      },
      {
        h: 'Tested without the internet',
        body: 'Every source has saved sample pages, and every Google API is faked in the tests, so the 390-plus tests run offline in seconds. Independent reviews of each module caught real bugs before they shipped, like a renamed sheet column that would have wiped every reminder.',
      },
    ],
  },
];

// ─── Live systems ────────────────────────────────────────────────────────────
// Byron, 11 Nov 2026: live sites he contributed to, shown first on the homepage and /projects.
// Summaries describe each site from its own pages; nothing here claims more than "contributed".
// Screenshots: public/images/live/<slug>.webp (1200×750) and <slug>-600.webp, taken 11 Nov 2026.

export interface LiveSystem {
  slug: string;
  name: string;
  /** One or two words for the tile. */
  kind: string;
  url: string;
  summary: string;
  contribution: string;
  /** EXPERIENCE org it was done under; the CV lists it on that role. */
  org: string;
}

export const LIVE_SYSTEMS: LiveSystem[] = [
  {
    // Byron, 16 Dec 2026: his own build, so "designed and built", not "contributed".
    slug: 'word-evangelism',
    name: 'Word Evangelism Ministries',
    kind: 'Church website',
    url: 'https://www.wordevangelism.org.zw',
    summary:
      'A church website with its own editing dashboard: the pastor and media team update events, service times, photos and pages themselves, with no developer needed.',
    contribution: 'Designed and built by me, and I look after it.',
    org: '',
  },
  {
    slug: 'deutsche-schule',
    name: 'Die Deutsche Schule',
    kind: 'School website',
    url: 'https://deutscheschule.co.zw',
    summary:
      'The school’s public website: German courses and ÖSD exams, plus routes to university, apprenticeships, voluntary service and au-pair placements in Germany.',
    contribution: 'Contributed as the school’s IT systems developer.',
    org: 'Die Deutsche Schule Harare',
  },
  {
    slug: 'muzukuru',
    name: 'Muzukuru',
    kind: 'Funeral streaming',
    url: 'https://muzukuru.com',
    summary:
      'Funeral and memorial livestreaming, so family who can’t travel can still be present. Streams, venues, pricing and quotes, all online.',
    contribution: 'Contributed as a developer at Muzukuru Streaming.',
    org: 'Muzukuru Streaming',
  },
  {
    slug: 'live-streaming-company',
    name: 'The Live Streaming Company',
    kind: 'Event livestreaming',
    url: 'https://livestreaming.co.zw',
    summary:
      'Professional livestreaming for conferences, church services and public events across Zimbabwe, to watch live or on demand.',
    contribution: 'Contributed as a developer.',
    org: 'Muzukuru Streaming',
  },
  {
    slug: 'chema',
    name: 'Chema',
    kind: 'Crowdfunding',
    url: 'https://chema.co.zw',
    summary:
      'Zimbabwe’s community crowdfunding platform, from Muzukuru Streaming: raise money for funerals, medical bills, school fees and community projects.',
    contribution: 'Contributed as a developer at Muzukuru Streaming.',
    org: 'Muzukuru Streaming',
  },
];

/** Byron's own projects that are live online: the homepage strip shows them after LIVE_SYSTEMS,
 *  linking to their case study (Byron, 8 Dec 2026). Images: /images/live/<slug>.webp + -600. */
export const LIVE_PROJECTS = ['family-risk'];

// ─── Home page proof strip ───────────────────────────────────────────────────
// Defined after PROJECTS so the count is derived, never hand-maintained.

export const PROOF = [
  { k: '21', v: 'A-Level points, 5 subjects' },
  // +1: the custom software Byron builds for Die Deutsche Schule, which isn't shown publicly
  // (Byron, 8 Dec 2026: mention it only in general terms, no details).
  { k: String(LIVE_SYSTEMS.length + LIVE_PROJECTS.length + 1), v: 'Live systems I’ve worked on' },
  { k: String(PROJECTS.length), v: 'Projects, web & mobile' },
  { k: '2', v: 'Languages: Shona & English' },
];

// ─── Experience ──────────────────────────────────────────────────────────────

export interface Role {
  title: string;
  org: string;
  /** TOFILL for both internships: real start and end dates. Omitted while empty. */
  period: string;
  current: boolean;
  bullets: string[];
}

export const EXPERIENCE: Role[] = [
  {
    title: 'IT Systems Developer',
    org: 'Die Deutsche Schule Harare',
    period: 'Sept 2026 – present',
    current: true,
    bullets: [
      'Build and run custom software for the school.',
      'Contributed to the school’s public website.',
      // Byron, 16 Dec 2026: the Starlink job (14 Dec) was for the school; kept general.
      'Installed Starlink internet and ran network cabling for the school.',
    ],
  },
  {
    title: 'Developer',
    org: 'Muzukuru Streaming',
    period: 'June 2026 – Aug 2026',
    current: false,
    bullets: [
      'Worked on more than three live systems, including Muzukuru, The Live Streaming Company and Chema.',
      'Engineered responsive image galleries, administrative moderation queues and interactive data tables across client and management portals.',
      'Implemented client-side WebP compression and resolved live-stream comment buffering bottlenecks, cutting storage use and speeding up page loads.',
      'Designed full-stack issue-tracking modules with priority tagging, automated status alerts, pagination and multi-state filtering.',
      'Integrated automated workflow agents and customer communication tooling with threshold-based escalation pathways.',
      'Hardened cross-platform media upload pipelines, patched cross-browser rendering bugs and built input validation for user onboarding flows.',
      'Led a team training session on integrating AI agents into the Tawk customer-communication platform.',
    ],
  },
  {
    title: 'Information Technology Intern',
    org: 'Powervision (Private) Limited',
    period: 'July 2025 – June 2026',
    current: false,
    bullets: [
      'Engineered and maintained internal web applications, building responsive user interfaces and secure RESTful backend services.',
      'Developed automated scripts and data workflows to streamline daily operations and remove manual reporting bottlenecks.',
      'Implemented automated data tracking and formula-driven dashboard tools to improve operational visibility across teams.',
      'Normalised database schemas and implemented role-based access control in Flask and SQLAlchemy, with migrations and tests.',
      'Monitored server health, network systems and branch hardware to maximise uptime, and supported staff with day-to-day IT issues.',
    ],
  },
];

export const LEADERSHIP = [
  { role: 'Chairperson', org: 'CoDe Youth Advisory Committee', period: 'May 2026 – present', focus: 'A study of delivering sexual and reproductive health services through collection lockers: people submit tests, request and receive results, and collect pills and condoms, using a web app, WhatsApp chat and payments.' },
  // Byron, 8–9 Dec 2026: on the 2026–2027 Enactus HIT executive; joined through the Enactus competition his team entered with ProfiLink.
  { role: 'Monitoring & Evaluations Officer', org: 'Enactus HIT', period: 'April 2026 – present', focus: 'On the 2026–2027 executive. I joined Enactus through its competition, which my team entered with ProfiLink.' },
  { role: 'Secretary', org: 'SAYWHAT', period: '', focus: 'Student sexual and reproductive health advocacy' },
  { role: 'Counsellor', org: 'Friendship Bench', period: '', focus: 'Student mental health: active listening and strict confidentiality' },
  { role: 'Peer Educator', org: 'O3 Plus', period: '', focus: 'Student welfare: turning complex topics into plain language' },
];

/** The Enactus HIT executive poster (Byron, 9 Dec 2026): shown under Leadership and as the cover of its blog post. */
export const ENACTUS_PHOTO = {
  src: '/images/enactus/hit-executive-2026-27.webp',
  src600: '/images/enactus/hit-executive-2026-27-600.webp',
  width: 1080,
  height: 690,
  alt: 'The 2026–2027 Enactus HIT executive: Tawananyasha Roy Mvuri, President; Elton Chirinda, Vice President; Mutsawashe Nicole Mutetwa, Secretary General; Shingiso Nyengerai, Project Director; Theresa Chirenje, Financial Director; Byron Tashinga Matsikembare, Monitoring and Evaluations Officer; Tapiwanashe Ngavaseke, Marketing and Publicity Officer',
  caption: 'The 2026–2027 Enactus HIT executive. I’m the monitoring and evaluations officer, bottom left.',
  post: '/blog/enactus-hit-executive',
  /** Enactus HIT's own pages (Byron, 9 Dec 2026). */
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/hit_enactus/' },
    { label: 'Facebook', href: 'https://www.facebook.com/hitenactus' },
  ],
};

// ─── Education ───────────────────────────────────────────────────────────────

export const EDUCATION = [
  {
    qualification: 'BTech (Honours) Computer Science',
    institution: 'Harare Institute of Technology',
    location: 'Harare',
    dates: 'Aug 2023 – 2027 (expected)',
    result: 'In progress',
    current: true,
    // Byron, 11 Nov 2026: his HIT 400 capstone, linked for search engines and readers.
    highlight: { label: 'Capstone (HIT 400): Family Risk', href: '/projects/family-risk' },
  },
  {
    qualification: 'ZIMSEC Advanced Level',
    institution: "St Faith's High School",
    location: 'Zimbabwe',
    dates: 'Jan 2021 – Dec 2022',
    result:
      '21 points: Computer Science A, Mechanical Mathematics A, Physics B, Chemistry B, Pure Mathematics C',
    current: false,
  },
  {
    qualification: 'ZIMSEC Ordinary Level',
    institution: 'Kriste Mambo High School',
    location: 'Zimbabwe',
    dates: 'Jan 2017 – Dec 2020',
    result:
      '15 subjects: 8 As and 7 Bs, including Mathematics, English, Computer Science, Physics and Shona',
    current: false,
  },
];

export interface Certification {
  title: string;
  issuer: string;
  focus: string;
  year: string;
  /** Individual course completions rolled up under one entry. */
  courses?: { name: string; date: string; id: string }[];
}

export const CERTIFICATIONS: Certification[] = [
  // Newest first. Dates and grades are from the certificates themselves (read 10 Nov 2026).
  { title: 'Data Science (GCI World)', issuer: 'Matsuo-Iwasawa Lab, University of Tokyo', focus: 'Fundamental theories and implementations of data science, final assessment passed', year: 'Aug 2026' },
  {
    title: 'Web development fundamentals (9 courses)',
    // Certificates (Jan–Mar 2026) are branded Frontend Masters; the company has since renamed itself Master.dev.
    issuer: 'Master.dev (formerly Frontend Masters)',
    focus: 'HTML, CSS and JavaScript, with build projects',
    year: 'Jan – Mar 2026',
    courses: [
      { name: 'Build a Game Project: Feed-A-Star-Mole', date: 'Mar 2026', id: '26afa05f21-QdGEMgizVR' },
      { name: 'Using JavaScript in Websites (AJAX, APIs, animations)', date: 'Mar 2026', id: '26afa05f21-WpPAlngdeI' },
      { name: 'Calculator Project: JavaScript', date: 'Feb 2026', id: '26afa05f21-iXeiSaMaxq' },
      { name: 'Introduction to JavaScript', date: 'Feb 2026', id: '26afa05f21-IASrfYRozE' },
      { name: 'Calculator Project: HTML & CSS', date: 'Feb 2026', id: '26afa05f21-yKhnCBodwR' },
      { name: 'Website Embeds & GitHub Pages', date: 'Feb 2026', id: '26afa05f21-hqghbEEeym' },
      { name: 'HTML Forms', date: 'Feb 2026', id: '26afa05f21-nAVlQwwJcH' },
      { name: 'Introduction to CSS', date: 'Feb 2026', id: '26afa05f21-keSvnKDtKC' },
      { name: 'Introduction to HTML', date: 'Jan 2026', id: '26afa05f21-XLRPmOEpIa' },
    ],
  },
  { title: 'Introduction to GitHub', issuer: 'GitHub Skills', focus: 'Version control and collaboration', year: '' },
  { title: 'Sexual and Reproductive Health course', issuer: 'SAYWHAT', focus: 'Peer health education', year: 'Feb 2024' },
  { title: 'National Foundation Certificate: Computer Operations Packages', issuer: 'HEXCO', focus: 'Office software and computer operation, graded Distinction', year: 'Apr 2021' },
  { title: 'National Foundation Certificate: ICT Fundamentals', issuer: 'HEXCO', focus: 'ICT foundations, graded Credit', year: 'Apr 2021' },
  { title: 'Basic Computer Appreciation Course', issuer: 'POTRAZ', focus: 'Digital literacy', year: 'Apr 2018' },
];

// ─── Skills (plain lists, never percentages) ─────────────────────────────────

export const SKILLS = [
  { area: 'Back end', items: ['Python', 'Flask', 'SQLAlchemy', 'Django', 'FastAPI', 'Jinja templating', 'REST APIs', 'RBAC'] },
  { area: 'Front end', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'Tailwind CSS'] },
  { area: 'Databases', items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB', 'Alembic migrations', 'Schema design'] },
  { area: 'Tooling and ops', items: ['Git and GitHub', 'Docker', 'GitHub Actions', 'pytest', 'Postman', 'VS Code', 'Anaconda'] },
  { area: 'Also used', items: ['Node.js', 'Java', 'C#', 'Kotlin', 'XML'] },
  { area: 'Learning next', items: ['React Native', 'TypeScript', 'Vue', 'Angular', 'Web scraping'] },
];

export const PEOPLE_SKILLS = [
  'Shona: native. English: advanced professional.',
  'Active listening and empathy, from counselling with Friendship Bench.',
  'Explaining complex ideas simply, from peer education with O3 Plus and SAYWHAT.',
  'Handling confidential information with care.',
  'Working independently and meeting deadlines under pressure.',
];

// ─── Referees ────────────────────────────────────────────────────────────────
// Contact details are deliberately absent: publishing them exposes referees to
// spam and scams. TOFILL: `quote`, once each referee has given written permission.
// Never write a quote on a referee's behalf.

export const REFEREES = [
  {
    name: 'Eng. A. Ndlovu',
    role: 'Chairperson, Computer Science Department, Harare Institute of Technology',
    relationship: 'Academic',
    quote: '',
  },
  {
    name: 'Mr O. Rubaba',
    role: 'Business Development Manager, Powervision',
    relationship: 'Internship',
    quote: '',
  },
  {
    name: 'Mr Manzimani',
    role: 'Senior Developer, Muzukuru Streaming',
    relationship: 'Internship',
    quote: '',
  },
];

// ─── Navigation ──────────────────────────────────────────────────────────────

export const NAV_ITEMS = [
  { label: 'Work', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER = {
  blurb: 'Python full-stack developer and HIT Computer Science student, building practical web apps in Harare.',
  // The design lists Work, About, Experience, Blog. Qualifications is added so it isn't orphaned.
  pages: [
    { label: 'Work', href: '/projects' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Experience', href: '/experience' },
    { label: 'Qualifications', href: '/qualifications' },
    { label: 'Blog', href: '/blog' },
  ],
};

// ─── Homepage copy (Figma frames 9:77 / 9:351) ───────────────────────────────

export const HOME = {
  // Byron, 16 Dec 2026: asked for a better headline that covers more than web apps.
  eyebrow: 'Byron Matsikembare · Developer · POTRAZ National CTF champion 2026',
  // Byron, 16 Dec 2026: "make this cooler". The word after "I build" cycles through `headlineWords`;
  // screen readers and search engines get `headlineSpoken`.
  headline: 'I build',
  headlineWords: ['web apps', 'websites', 'software', 'networks', 'Starlink'],
  headlineSpoken: 'web apps, websites, software, networks and Starlink installations',
  headlineTail: 'that solve',
  headlineEmphasis: 'real problems in Zimbabwe',
  /** Hero photo (Byron, 16 Dec 2026: "a picture of me with a trophy"). */
  heroImage: {
    src: '/images/hero-trophy',
    // Byron's own photo from the night of the final (WhatsApp, 1 Dec 2026).
    alt: 'Me smiling with the POTRAZ National Capture the Flag first-place trophy and my finalist lanyard, at the venue after the final',
    caption: '1st of 20 teams, POTRAZ National CTF, Dec 2026',
    href: '/blog/potraz-ctf-first-place',
  },
  /** Not in the Figma frame: added because the current role must appear in the hero. */
  currentRole: "IT systems developer at Die Deutsche Schule Harare, where I build custom software for the school.",
  availability: 'Open to roles in Zimbabwe & remote, freelance work & partners',
  /** Shown only when public/cv.pdf exists. */
  cvPath: '/cv.pdf',
  /** Above the services: the live systems (LIVE_SYSTEMS, then LIVE_PROJECTS), sliding when they don't fit. */
  live: { eyebrow: 'Live systems I’ve worked on' },
  // Byron, 11 Nov 2026: most relevant first. myPowervision removed from the site (Byron, 8 Dec 2026).
  // Byron, 11 Nov 2026: the HIT 400 capstone replaces Word Evangelism, and leads.
  selected: ['family-risk', 'flask-setup', 'pricepick', 'cogniadapt'],
  // Byron, 10 Nov 2026: the services he offers, plus his goal of starting a company.
  services: {
    eyebrow: 'Services',
    // Byron, 16 Dec 2026: the heading should name networking too.
    heading: 'Websites, software, networking and Starlink installation',
    /** Byron, 16 Dec 2026: Starlink-only video cards above the icon grid, from the DDS install. */
    featured: [
      { h: 'Mounting the dish', body: 'Drilling the wall mount on a rooftop in Harare.', video: '/videos/starlink-mounting.mp4', poster: '/images/networking/starlink-mounting-poster.webp', label: 'Me drilling the wall mount for a Starlink dish on a Harare rooftop' },
      { h: 'Dish up, signal in', body: 'Starlink mounted, aimed and online over the city.', video: '/videos/starlink-dish.mp4', poster: '/images/networking/starlink-dish-poster.webp', label: 'The installed Starlink dish on its mount, with the Harare skyline behind it' },
      { h: 'Cable run inside', body: 'Routing the network cable through the ceiling to the router.', video: '/videos/starlink-cabling.mp4', poster: '/images/networking/starlink-cabling-poster.webp', label: 'Ceiling tiles lifted and a ladder in the corridor while the Starlink cable is run through the building' },
    ],
    items: [
      { icon: 'globe', h: 'Websites', body: 'Fast, mobile-friendly sites for businesses, ministries and individuals.' },
      { icon: 'blocks', h: 'Custom software', body: 'Web apps built around how you already work, like the software I build for a school.' },
      { icon: 'calendar-heart', h: 'Invites & voting', body: 'Web-based wedding invitations, online voting and similar sites for events.' },
      { icon: 'lightbulb', h: 'Consulting', body: 'Advice on choosing a stack, planning a system or improving the one you have.' },
      // Byron, 16 Dec 2026: networking replaces project assistance (still offered under consulting on /services).
      { icon: 'satellite-dish', h: 'Networking & Starlink', body: 'Starlink installation, network cabling, Wi-Fi and router setup, and IT support.' },
      { icon: 'graduation-cap', h: 'Learning support', body: 'Guidance for students learning to code, and collaboration on shared projects.' },
      { icon: 'share-2', h: 'Free sharing', body: 'Open-source code like Flask-Setup, and lessons shared freely on this blog.' },
      { icon: 'handshake', h: 'Partnerships', body: 'I’m working toward starting a software company, and I’m looking for business partners.' },
    ],
  },
  work: { eyebrow: 'Portfolio', heading: 'Selected work' },
  experience: { eyebrow: 'Experience', heading: 'Where I have shipped real work' },
  blog: { eyebrow: 'Recent blog', heading: 'Notes on Python, building and student life' },
  cta: {
    heading: "Let's build something useful together.",
    body: 'Have a role, a project or a business idea in mind? I\u2019d love to hear about it.',
  },
} as const;

/** "Sept 2026 – present" → "2026 – now"; "June 2026 – Aug 2026" → "2026". */
export function yearRange(period: string): string {
  const years = period.match(/\d{4}/g) ?? [];
  const open = /present|now/i.test(period);
  if (!years.length) return period;
  if (open) return `${years[0]} – now`;
  return years[0] === years[years.length - 1] ? years[0] : `${years[0]} – ${years[years.length - 1]}`;
}
