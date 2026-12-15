import { PortfolioProject } from '../types';
import { SITE_CONFIG } from '../config/siteConfig';

// Import local image assets to ensure correct Vite production bundling
import heroWorkspaceImg from '../assets/images/hero_agency_workspace_1792693348086.jpg';
import jungleLaneImg from '../assets/images/portfolio_jungle_lane_safaris_1792735289462.jpg';
import safariExpeditionsImg from '../assets/images/portfolio_safari_expeditions_1792693349575.jpg';
import artisanCoffeeImg from '../assets/images/portfolio_artisan_coffee_1792693349745.jpg';
import telemedHealthImg from '../assets/images/portfolio_telemed_health_1792693350255.jpg';
import fintechPortalImg from '../assets/images/portfolio_fintech_portal_1792693349878.jpg';

export const ASSETS = {
  heroWorkspace: heroWorkspaceImg,
  jungleLane: jungleLaneImg,
  safariExpeditions: safariExpeditionsImg,
  artisanCoffee: artisanCoffeeImg,
  telemedHealth: telemedHealthImg,
  fintechPortal: fintechPortalImg,
};

export const AGENCY_CONFIG = {
  name: SITE_CONFIG.businessName,
  tagline: SITE_CONFIG.tagline,
  email: SITE_CONFIG.email,
  phone: SITE_CONFIG.phone,
  phoneDisplay: SITE_CONFIG.phoneDisplay,
  whatsappRaw: SITE_CONFIG.whatsappRaw,
  location: SITE_CONFIG.location,
  operatingHours: `${SITE_CONFIG.operatingHours} (${SITE_CONFIG.serviceScope})`,
  pricingDisclaimer: SITE_CONFIG.disclosures.startingPriceNotice,
  socialLinks: SITE_CONFIG.socialLinks,
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'jungle-lane-safaris',
    title: 'Jungle Lane Safaris',
    client: 'Jungle Lane Safaris Ltd',
    category: 'web-application',
    categoryLabel: 'Safari & Tour Travel Platform',
    summary:
      'A bespoke tour and travel booking website for Jungle Lane Safaris (junglelanesafaris.co.ke), presenting curated road and air safari packages, wildlife itineraries, and coastal getaways across Kenya, Uganda, and Tanzania.',
    challenge:
      'Jungle Lane Safaris needed a fast, mobile-ready digital platform displaying East African safari circuits clearly while routing traveler enquiries directly to their consultation desk.',
    solution:
      'Designed and built a high-performance travel platform with structured destination circuits (Maasai Mara, Serengeti, Bwindi), clear package breakdowns, and direct WhatsApp and form booking pathways.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'SEO Architecture'],
    image: ASSETS.jungleLane,
    liveUrl: 'https://junglelanesafaris.co.ke',
    featured: true,
    year: '2025',
    deliverables: [
      'Structured East Africa safari package catalogue',
      'Maasai Mara, Amboseli, Serengeti & Bwindi itineraries',
      'Mobile-ready inquiry & WhatsApp booking funnel',
      'Fast asset delivery on mobile networks',
    ],
  },
  {
    id: 'equatorial-brew',
    title: 'Equatorial Brew Specialty Coffee',
    client: 'Equatorial Coffee Roasters Kenya',
    category: 'ecommerce',
    categoryLabel: 'E-commerce Storefront',
    summary:
      'Direct-to-consumer online coffee storefront engineered for single-origin Kenyan roasts with M-Pesa checkout and international card processing.',
    challenge:
      'Legacy storefront suffered from slow mobile page loads and lacked native Kenyan M-Pesa mobile money support at checkout.',
    solution:
      'Built a clean headless storefront with M-Pesa STK Push integration alongside international card checkout, inventory controls, and tasting filters.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'M-Pesa Daraja API', 'Stripe'],
    image: ASSETS.artisanCoffee,
    featured: true,
    year: '2025',
    deliverables: [
      'M-Pesa STK Push mobile checkout',
      'Single-origin roast & grind variant selector',
      'Order management & customer notifications',
      'Fast mobile-first product browsing',
    ],
  },
  {
    id: 'medicare-connect',
    title: 'MediCare Connect Appointment Portal',
    client: 'MediCare Health Group',
    category: 'web-application',
    categoryLabel: 'Booking & Healthcare System',
    summary:
      'Clinician availability portal and patient appointment system designed for reliable booking and structured patient communication.',
    challenge:
      'Patients across regional counties needed a straightforward online appointment system to confirm specialist availability without phone queues.',
    solution:
      'Developed a role-based booking portal with availability management, automated appointment alerts, and lightweight mobile access.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    image: ASSETS.telemedHealth,
    featured: true,
    year: '2025',
    deliverables: [
      'Clinician availability & slot management',
      'Patient booking & reminder workflows',
      'Role-based administrative controls',
      'Lightweight low-bandwidth web UI',
    ],
  },
  {
    id: 'finsync-merchant',
    title: 'FinSync Merchant Portal',
    client: 'FinSync Payments Africa',
    category: 'business-website',
    categoryLabel: 'Corporate & Fintech Showcase',
    summary:
      'Corporate web platform and integration portal presenting multi-rail East African payment solutions for corporate finance and developer teams.',
    challenge:
      'Needed clear commercial positioning and structured documentation flows for both executive decision-makers and integration engineers.',
    solution:
      'Crafted a clean dark-mode corporate showcase with clear service tiers, technical overview pages, and merchant onboarding lead forms.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    image: ASSETS.fintechPortal,
    featured: true,
    year: '2026',
    deliverables: [
      'Corporate product architecture & documentation layout',
      'Structured merchant inquiry capture',
      'Responsive multi-device performance',
      'Clean technical SEO markup',
    ],
  },
];

export const WORK_PROCESS = [
  {
    step: '01',
    name: 'Discovery & Technical Scope',
    description:
      'We review your business objectives, select the appropriate catalogue tier or custom workflow, and issue a transparent written quotation and timeline.',
  },
  {
    step: '02',
    name: 'UI/UX Design & Approval',
    description:
      'We design responsive layouts tailored to your brand identity and commercial goals, refining within agreed review milestones before build.',
  },
  {
    step: '03',
    name: 'Engineering, Payments & QA',
    description:
      'We build with clean React, TypeScript, and scalable backends, integrating M-Pesa, card gateways, SEO metadata, and mobile responsiveness.',
  },
  {
    step: '04',
    name: 'Launch, Handover & Support',
    description:
      'We configure domains, SSL, and production hosting, train your team, and support ongoing growth via maintenance or SEO retainers.',
  },
];

export const NEXT_STEPS = [
  {
    step: '1',
    title: 'Scope Assessment',
    description:
      'Our technical lead reviews your selected package, add-ons, or custom software brief within 2 business hours.',
  },
  {
    step: '2',
    title: 'Consultation Call',
    description:
      'We schedule a focused 15-minute call via WhatsApp or Google Meet to confirm requirements, integrations, and timeline.',
  },
  {
    step: '3',
    title: 'Written Quotation',
    description:
      'You receive an itemized written quotation separating one-time build fees, recurring hosting/maintenance, and payment milestones.',
  },
];

export const AGENCY_BENEFITS = [
  {
    title: 'Transparent Commercial Pricing',
    description:
      'Clear KES and USD starting packages so you know baseline costs upfront before requesting a formal written scope.',
  },
  {
    title: 'Kenyan & Global Payment Rails',
    description:
      'Practical integrations with M-Pesa Daraja APIs alongside international card processors for cross-border growth.',
  },
  {
    title: 'Clean, Scalable Architecture',
    description:
      'Modern React, TypeScript, and modular backend systems engineered for speed, security, and long-term maintainability.',
  },
  {
    title: 'Accountable Written Agreements',
    description:
      'Clear deliverables, defined revision rounds, transparent third-party cost separation, and full ownership upon completion.',
  },
];

export const FAQS = [
  {
    question: 'Are the prices shown in the catalogue final or starting prices?',
    answer:
      'All prices listed in our KES and USD catalogues are proposed starting prices. Standard websites and hosting packages follow the stated baseline scope, while custom software systems, multi-vendor platforms, and specialized API integrations undergo a technical assessment before a final written quotation is issued.',
  },
  {
    question: 'Why are Kenyan (KES) and International (USD) prices structured separately?',
    answer:
      'Our KES and USD tiers are maintained as separate commercial packages tailored to domestic Kenyan and international operational requirements, rather than relying on fluctuating daily exchange rates. International projects also include formal cross-border scope agreements and payment rail considerations.',
  },
  {
    question: 'Are domain registration and hosting included in website development packages?',
    answer:
      'Domain registration and annual hosting are billed separately from one-time website development fees so you have clear visibility over recurring renewal costs and retain full ownership of your domain.',
  },
  {
    question: 'What is the difference between SEO setup in a website build and monthly SEO services?',
    answer:
      'Website packages include one-time foundational on-page SEO (clean HTML structure, metadata, responsive speed). Monthly SEO plans (Starter, Growth, Premium) are ongoing campaigns covering keyword strategy, competitor tracking, Google Business Profile optimization, content tuning, and monthly reporting. Note that no ethical agency guarantees specific search rankings.',
  },
  {
    question: 'What do Website Maintenance retainers cover, and what is excluded?',
    answer:
      'Maintenance retainers cover proactive health checks, backup monitoring, security reviews, software updates, and minor text, image, or layout edits within agreed monthly limits. Major website redesigns, new software features, and extensive content creation are quoted separately.',
  },
  {
    question: 'What happens if I need changes after the project starts?',
    answer:
      'Each package includes clearly defined revision rounds during the design and review stages. Requests for new features or pages outside the signed scope are estimated clearly through a written change request before any extra billing occurs.',
  },
];
