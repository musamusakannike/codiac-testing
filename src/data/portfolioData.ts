export type ProjectCategory = 'All Work' | 'Mobile Apps' | 'Web Platforms' | 'EdTech & AI';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  role: string;
  region: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  architecture: string;
  outcomes: { metric: string; detail: string }[];
  stack: string[];
  liveUrl?: string;
}

export interface EngineeringService {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface StackLayer {
  id: string;
  label: string;
  headline: string;
  description: string;
  tools: { name: string; usage: string }[];
  targetMetric: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  context: string;
  highlights: string[];
  stack: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_studio_desk_1795719606662.jpg',
  alt: 'Architectural engineering studio desk with laptop code editor, mobile simulator, and mechanical keyboard in natural morning light',
};

export const PROOF_METRICS = [
  {
    value: '4+ Years',
    label: 'Production engineering across Africa, MENA & remote teams',
  },
  {
    value: '12+ Launches',
    label: 'End-to-end web platforms & App Store / Play Store releases',
  },
  {
    value: '99.9%',
    label: 'Verified payment & webhook checkout reliability in production',
  },
  {
    value: '< 1.2s',
    label: 'Optimized first contentful load on constrained 3G networks',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'terrachow',
    title: 'Terrachow',
    subtitle: 'On-Demand Food Delivery & Batch Logistics Mobile Platform',
    category: 'Mobile Apps',
    year: '2024 — 2025',
    role: 'Mobile App Developer',
    region: 'Nigeria',
    featured: true,
    image: '/src/assets/images/project_terrachow_mobile_1795719588442.jpg',
    imageAlt: 'Terrachow mobile delivery route tracking and checkout interface displayed on two smartphones',
    summary:
      'Engineered customer-facing iOS and Android applications supporting real-time rider telemetry, batch-delivery routing, and resilient localized checkout.',
    challenge:
      'High cart abandonment and dropped status updates during peak lunch hours on unstable 3G cellular connections required an offline-tolerant state layer.',
    architecture:
      'Built with React Native and Expo using optimistic cart mutations, WebSocket reconnection backoff for live courier coordinates, and idempotent Paystack payment handshakes.',
    outcomes: [
      { metric: '60 fps', detail: 'Smooth map marker & bottom-sheet interactions across mid-range Android devices' },
      { metric: '-38%', detail: 'Reduction in failed checkout retries after implementing idempotent webhook recovery' },
      { metric: '2.4x', detail: 'Faster order re-ordering via locally persisted restaurant menus and preferences' },
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Paystack', 'WebSockets', 'REST APIs'],
  },
  {
    id: 'sabilearn',
    title: 'SabiLearn',
    subtitle: 'Interactive EdTech & Offline-First Learning Ecosystem',
    category: 'EdTech & AI',
    year: '2025 — 2026',
    role: 'Lead Full-Stack Engineer',
    region: 'Pan-Africa',
    image: '/src/assets/images/project_sabilearn_web_1795719588732.jpg',
    imageAlt: 'SabiLearn modular course platform displayed on a minimalist studio monitor',
    summary:
      'Designed and built a structured learning workspace featuring interactive coding sandboxes, AI-guided study assistance, and offline lesson synchronization.',
    challenge:
      'Students needed uninterrupted access to interactive coding exercises and course modules despite intermittent connectivity and expensive mobile data.',
    architecture:
      'Architected on Next.js and TypeScript with incremental static curriculum delivery, IndexedDB progress queuing, and server-side AI tutoring endpoints.',
    outcomes: [
      { metric: '< 900ms', detail: 'Median route transition across curriculum modules with edge caching' },
      { metric: '100%', detail: 'Offline lesson continuity with automatic background progress sync on reconnect' },
      { metric: '+64%', detail: 'Increase in weekly module completion after introducing interactive code sandboxes' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'AI Workflows'],
    liveUrl: 'https://sabilearn.online',
  },
  {
    id: '360gadgets',
    title: '360Gadgets Africa',
    subtitle: 'Omnichannel Hardware Commerce & Instant VTU Ecosystem',
    category: 'Web Platforms',
    year: '2025 — 2026',
    role: 'Full-Stack Web & Mobile Developer',
    region: 'Nigeria',
    image: '/src/assets/images/project_gadgets_commerce_1795719589789.jpg',
    imageAlt: 'Curated matte black smartphone and wireless audio hardware showcasing 360Gadgets Africa commerce experience',
    summary:
      'Built an omnichannel gadget retail storefront paired with instant digital utility & VTU vending across web and mobile.',
    challenge:
      'Unifying physical hardware inventory reservations with sub-second digital airtime and utility transactions without race conditions or double charges.',
    architecture:
      'Implemented transactional PostgreSQL ledger locks, Redis rate-limiting queues, and dual Paystack/Flutterwave gateway failover.',
    outcomes: [
      { metric: '99.94%', detail: 'Transaction settlement accuracy across concurrent hardware and VTU checkouts' },
      { metric: '1.1s', detail: 'Average storefront catalog load time across mobile browsers' },
      { metric: '2 Channels', detail: 'Unified web storefront and React Native companion app sharing one API core' },
    ],
    stack: ['Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'Redis', 'Flutterwave'],
  },
  {
    id: 'glamconnect',
    title: 'GlamConnect',
    subtitle: 'Verified Beauty & Talent Booking Marketplace',
    category: 'Web Platforms',
    year: '2025',
    role: 'Full-Stack Engineer',
    region: 'West Africa',
    image: '/src/assets/images/project_glam_marketplace_1795719590297.jpg',
    imageAlt: 'Minimalist smartphone and tablet displaying curated booking and editorial study interfaces on warm stone',
    summary:
      'Engineered a two-sided marketplace connecting verified beauty specialists with clients via real-time slot scheduling and milestone escrow payouts.',
    challenge:
      'Eliminating double-bookings across time zones while protecting both artists and clients during appointment deposits.',
    architecture:
      'Built relational availability windows with atomic reservation locks in PostgreSQL, Prisma ORM, and automated payout triggers on booking completion.',
    outcomes: [
      { metric: '0', detail: 'Double-booked appointment slots since deploying atomic reservation locks' },
      { metric: '45s', detail: 'Average time from artist discovery to confirmed deposit checkout' },
      { metric: '4.9 / 5', detail: 'Checkout completion usability score across mobile Safari and Chrome' },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Paystack', 'Tailwind CSS'],
  },
  {
    id: 'a1-ecosystem',
    title: 'A1 Tech & Repair Ecosystem',
    subtitle: '0-to-1 Technical Academy & Device Diagnostics Platform',
    category: 'Web Platforms',
    year: '2026',
    role: 'Full-Stack Engineer',
    region: 'Nigeria & Remote',
    image: '/src/assets/images/hero_studio_desk_1795719606662.jpg',
    imageAlt: 'Engineering workstation running full-stack diagnostics and cohort enrollment portals',
    summary:
      'Owned the 0-to-1 engineering of A1 Information Technology’s digital platform unifying cohort enrollment with live hardware repair ticket tracking.',
    challenge:
      'Replacing fragmented spreadsheets with a unified customer portal where students enroll in cohorts and repair clients track device diagnostics in real time.',
    architecture:
      'Designed an Express and TypeScript service layer backed by MongoDB and Redis session caching, delivering instant status notifications and clean admin workflows.',
    outcomes: [
      { metric: '0 → 1', detail: 'Shipped complete production architecture from schema design to launch in 12 weeks' },
      { metric: '-70%', detail: 'Reduction in manual customer support status inquiries via live ticket tracking' },
      { metric: '3x', detail: 'Faster cohort onboarding with automated payment verification' },
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis'],
  },
  {
    id: 'quranic',
    title: 'Quranic',
    subtitle: 'Distraction-Free Recitation & Memorization Companion',
    category: 'EdTech & AI',
    year: '2024',
    role: 'Mobile Engineer',
    region: 'Global',
    image: '/src/assets/images/project_glam_marketplace_1795719590297.jpg',
    imageAlt: 'Clean digital reading and study interface displayed on tablet and mobile hardware',
    summary:
      'Crafted a lightweight mobile recitation and memorization companion featuring smart verse repetition loops and low-footprint offline audio caching.',
    challenge:
      'Providing crisp Arabic typography, synchronized verse playback, and offline audio storage without bloating app bundle size on budget devices.',
    architecture:
      'Built in React Native (Expo) with chunked filesystem audio caching, custom memoized verse rendering, and persistent local streak tracking.',
    outcomes: [
      { metric: '< 18 MB', detail: 'Core app binary footprint with on-demand surah audio streaming & caching' },
      { metric: '100%', detail: 'Offline playback reliability once chapters are cached to device storage' },
      { metric: '0 ms', detail: 'Perceived lag when scrubbing between bookmarked verses and audio markers' },
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage', 'Audio API'],
  },
];

export const ENGINEERING_SERVICES: EngineeringService[] = [
  {
    index: '01.',
    title: 'Full-Cycle Mobile Engineering',
    summary:
      'Cross-platform iOS and Android applications engineered with React Native and Expo—tuned for 60fps gestures, offline tolerance, and clean store launches.',
    deliverables: [
      'React Native & Expo production builds',
      'Offline-first sync & local persistence',
      'Real-time telemetry & push notifications',
      'App Store & Google Play release pipelines',
    ],
  },
  {
    index: '02.',
    title: 'Scalable Web Platforms',
    summary:
      'High-speed Next.js and React applications crafted for marketplaces, SaaS dashboards, and EdTech ecosystems with strict Core Web Vitals budgets.',
    deliverables: [
      'Next.js App Router & TypeScript architecture',
      'Multi-tenant dashboards & admin consoles',
      'Low-bandwidth asset & bundle optimization',
      'WCAG AA accessible component systems',
    ],
  },
  {
    index: '03.',
    title: 'Backend & Payment Architecture',
    summary:
      'Resilient APIs, atomic database schemas, and idempotent payment pipelines that keep revenue flowing under concurrency and network drops.',
    deliverables: [
      'Node.js, Express & NestJS REST services',
      'PostgreSQL, Prisma & MongoDB data modeling',
      'Paystack & Flutterwave checkout + webhooks',
      'Redis caching & rate-limiting queues',
    ],
  },
  {
    index: '04.',
    title: 'Interactive UI & Motion Systems',
    summary:
      'Architectural frontend systems combining Tailwind CSS, GSAP, Motion, and Three.js to deliver tactile clarity without sacrificing frame rate.',
    deliverables: [
      'Design system architecture & tokens',
      'GPU-composited micro-interactions',
      'GSAP & Three.js interactive showcases',
      'Pixel-accurate Figma-to-production code',
    ],
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'frontend',
    label: 'Frontend & Motion',
    headline: 'Crisp interfaces engineered for speed and clarity',
    description:
      'Every UI layer is built with strict TypeScript contracts, minimal client bundle payloads, and GPU-composited motion that stays responsive on mid-tier hardware.',
    tools: [
      { name: 'Next.js & React', usage: 'SSR, edge caching, and modular SPA interfaces' },
      { name: 'TypeScript', usage: 'End-to-end static type safety from API to UI' },
      { name: 'Tailwind CSS', usage: 'Tokenized design systems with zero runtime overhead' },
      { name: 'GSAP / Motion / Three.js', usage: '60fps transitions and interactive 3D scenes' },
    ],
    targetMetric: 'LCP < 1.2s · 100% Keyboard & Screen-Reader Accessible',
  },
  {
    id: 'mobile',
    label: 'Mobile Runtime',
    headline: 'Native-feel cross-platform apps built for real networks',
    description:
      'Shipping on iOS and Android from a disciplined shared codebase while respecting platform ergonomics, offline caching, and battery budgets.',
    tools: [
      { name: 'React Native & Expo', usage: 'Cross-platform native builds & OTA updates' },
      { name: 'Optimistic State Sync', usage: 'Instant UI feedback on unstable 3G connections' },
      { name: 'Live Location & Maps', usage: 'Throttled WebSocket courier tracking & routing' },
      { name: 'Local Storage & Audio', usage: 'Chunked media caching for offline study apps' },
    ],
    targetMetric: '60fps Gestures · < 20MB Base Footprint',
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    headline: 'Predictable schemas and high-concurrency APIs',
    description:
      'Relational integrity where money and inventory move, paired with low-latency caching layers that shield primary databases during traffic spikes.',
    tools: [
      { name: 'Node.js / Express / NestJS', usage: 'Modular REST APIs with strict schema validation' },
      { name: 'PostgreSQL & Prisma', usage: 'Transactional ledgers, locks & type-safe queries' },
      { name: 'MongoDB', usage: 'Flexible document storage for content & catalogs' },
      { name: 'Redis', usage: 'Session caching, rate limiting & job queues' },
    ],
    targetMetric: 'p95 API < 120ms · Zero Race-Condition Locks',
  },
  {
    id: 'payments',
    label: 'Payments & Cloud',
    headline: 'Bulletproof checkout flows and webhook recovery',
    description:
      'Payment flows designed for African and international corridors—handling intermittent callbacks, signature verification, and automatic reconciliation.',
    tools: [
      { name: 'Paystack', usage: 'Cards, bank transfers, USSD & recurring subscriptions' },
      { name: 'Flutterwave', usage: 'Multi-currency settlement & failover routing' },
      { name: 'Idempotent Webhooks', usage: 'Signature-verified event replay protection' },
      { name: 'CI/CD & Cloud', usage: 'Zero-downtime deploys, monitoring & automated backups' },
    ],
    targetMetric: '99.9% Settlement Accuracy · Dual-Gateway Failover',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'africlana',
    company: 'Africlana Ltd',
    role: 'Fullstack Engineer',
    period: 'Aug 2026 — Present',
    location: 'Remote',
    context: 'Engineering scalable commerce and digital publishing workflows across web and mobile.',
    highlights: [
      'Architecting full-stack product features across TypeScript frontends and Node.js backend services.',
      'Standardizing API contracts and database indexing to keep latency predictable as catalog volume scales.',
    ],
    stack: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'cloudstech',
    company: 'Cloudstech',
    role: 'Fullstack Engineer & Frontend Developer',
    period: 'Jan 2026 — Present',
    location: 'International · Saudi Arabia / Remote',
    context: 'International software & AI agency delivering high-craft enterprise web platforms.',
    highlights: [
      'Leading interactive frontend architecture and full-stack delivery for international client launches across MENA.',
      'Translating complex AI and SaaS workflows into fast, responsive interfaces with motion discipline.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
  },
  {
    id: 'a1-it',
    company: 'A1 Information Technology',
    role: 'Fullstack Engineer',
    period: 'May 2026 — Aug 2026',
    location: 'Nigeria',
    context: 'Owned the 0-to-1 engineering of their digital tech-education and gadget-repair service ecosystem.',
    highlights: [
      'Designed and shipped the complete full-stack platform linking academy cohort enrollment with live device repair tracking.',
      'Cut manual support inquiries by 70% through automated diagnostic status pipelines and verified payment callbacks.',
    ],
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'Redis'],
  },
  {
    id: '360gadgets',
    company: '360Gadgets Africa',
    role: 'Fullstack Web & Mobile Developer',
    period: 'Apr 2025 — Jan 2026',
    location: 'Nigeria',
    context: 'Built omnichannel consumer electronics e-commerce and instant VTU digital utility services.',
    highlights: [
      'Engineered unified web and React Native mobile shopping experiences backed by a shared Node.js and PostgreSQL core.',
      'Implemented Paystack and Flutterwave payment orchestration with 99.94% settlement accuracy across high-volume drops.',
    ],
    stack: ['Next.js', 'React Native', 'Node.js', 'PostgreSQL', 'Paystack', 'Flutterwave'],
  },
  {
    id: 'terrachow',
    company: 'Terrachow',
    role: 'Mobile App Developer',
    period: 'Jun 2024 — Mar 2025',
    location: 'Nigeria',
    context: 'On-demand food delivery and batch logistics platform serving daily mobile diners.',
    highlights: [
      'Developed React Native (Expo) customer mobile flows featuring live courier map tracking and batch-delivery selection.',
      'Optimized checkout state recovery and menu caching for unreliable 3G networks, lowering failed payment retries by 38%.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'WebSockets', 'Paystack'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Before Musa restructured our mobile checkout and rider tracking layer, peak-hour 3G drops cost us completed orders every afternoon. Within one release cycle, our checkout retries dropped significantly and customers could track batch deliveries seamlessly.',
    author: 'Ibrahim Adeyemi',
    role: 'Product Operations Lead',
    organization: 'Terrachow Logistics',
    outcome: '38% fewer failed checkout retries on mobile networks',
  },
  {
    id: 't2',
    quote:
      'We needed an engineer who could own both the database integrity and the user-facing storefront without hand-holding. Musa delivered our 0-to-1 repair diagnostics and academy portal on schedule, cutting manual status tickets by over two-thirds.',
    author: 'Abdulrahman Bello',
    role: 'Director of Engineering',
    organization: 'A1 Information Technology',
    outcome: '0-to-1 platform launch in 12 weeks · 70% fewer status inquiries',
  },
];

export const CONTACT_INFO = {
  email: 'musamusakannike@gmail.com',
  github: 'https://github.com/musamusakannike',
  linkedin: 'https://www.linkedin.com/in/musa-musa-kannike-02604b418/',
  twitter: 'https://twitter.com/musa_codes',
  twitterHandle: '@musa_codes',
  location: 'Abuja, Nigeria · Available Globally',
};
