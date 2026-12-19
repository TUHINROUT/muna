export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: string;
  accent: string;
  tagline: string;
  problem: string;
  solution: string;
  features: string[];
  deliverables: string[];
  process: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  core: boolean;
};

const std = [
  { t: "Discover", d: "We listen, audit your current setup and define goals." },
  { t: "Plan", d: "Scope, milestones and a clear roadmap you approve." },
  { t: "Build", d: "Agile delivery with regular previews and feedback." },
  { t: "Launch", d: "Testing, go-live and hands-on team training." },
  { t: "Support", d: "Ongoing maintenance and improvements, subject to agreement." },
];

export const services: Service[] = [
  {
    slug: "enterprise-it-software",
    title: "Enterprise IT & Software Solutions",
    short: "Custom web development, mobile apps and enterprise software built around how your business actually works.",
    icon: "code",
    accent: "#2563EB",
    tagline: "Software that fits your business — not the other way around.",
    problem: "Off-the-shelf tools rarely match your workflow, leaving teams with spreadsheets, duplicate entry and slow reporting.",
    solution: "We design and build responsive websites, web applications, portals and automation that remove manual work and give you clear visibility.",
    features: ["Corporate & business websites", "Web applications & dashboards", "Mobile-ready apps", "Business automation & integrations", "CMS setup & analytics", "Maintenance & support plans"],
    deliverables: ["Responsive UI/UX design", "Production-ready codebase", "Admin / CMS panel", "Deployment & documentation", "Team training"],
    process: std,
    faqs: [
      { q: "Can you build a website for any industry?", a: "Yes. We build corporate, hotel, restaurant, education, healthcare, travel, real-estate and e-commerce websites, and tailor the features to each business." },
      { q: "Will I be able to edit the content myself?", a: "Yes. We set up an easy admin / CMS so your team can update pages, banners and posts without a developer." },
      { q: "How long does a typical project take?", a: "It depends on scope and content readiness. We share an indicative timeline in your proposal after the discovery call." },
    ],
    core: true,
  },
  {
    slug: "hospitality-pms",
    title: "Hospitality & Property Management (PMS)",
    short: "Integrated operational tools for hotels, resorts and rentals — reservations, front desk, housekeeping and billing.",
    icon: "building",
    accent: "#06B6D4",
    tagline: "Run every room, guest and report from one place.",
    problem: "Hotels lose revenue and time when reservations, room status and billing live in separate systems.",
    solution: "We help you select, implement and integrate a Property Management System with your channel manager, booking engine and website.",
    features: ["Reservations & front desk", "Room status & housekeeping", "Guest profiles & billing", "Reports & night audit", "OTA & channel connectivity", "Hotel website integration"],
    deliverables: ["Requirement mapping", "Software selection & setup", "Data migration support", "Staff training", "Go-live assistance"],
    process: std,
    faqs: [
      { q: "Is the PMS built by MUBNEXA?", a: "We clearly disclose whether a solution is MUBNEXA-owned, a partner product or an implementation / reseller offering — before you decide." },
      { q: "Can you request a hotel demo?", a: "Yes. Share your hotel name, city, room count and current system and we will arrange a walkthrough." },
    ],
    core: true,
  },
  {
    slug: "corporate-consulting",
    title: "Corporate Consulting & Advisory",
    short: "Business strategy, compliance guidance and growth consulting for start-ups, SMEs and established firms.",
    icon: "handshake",
    accent: "#8B5CF6",
    tagline: "Clear strategy. Confident decisions.",
    problem: "Growing businesses struggle with unclear priorities, process gaps and compliance uncertainty.",
    solution: "Our advisors map your goals, simplify operations and build a practical growth roadmap you can execute.",
    features: ["Business strategy & planning", "Process improvement", "Compliance guidance", "Go-to-market advice", "Digital transformation roadmap", "Performance tracking"],
    deliverables: ["Business assessment", "Growth roadmap", "Process documentation", "KPI framework", "Quarterly reviews"],
    process: std,
    faqs: [
      { q: "Do you provide legal or tax advice?", a: "We provide business and compliance guidance. For legal or tax matters we recommend qualified professionals." },
      { q: "Who is this service for?", a: "Start-ups, SMEs, hotels, clinics, institutions and professional service firms." },
    ],
    core: true,
  },
  {
    slug: "digital-marketing-local-seo",
    title: "Digital Marketing & Local SEO",
    short: "Visibility programs for Bhubaneswar, Odisha and nationwide — SEO, social, paid ads, content and reporting.",
    icon: "megaphone",
    accent: "#F97316",
    tagline: "Be found by customers who are already searching.",
    problem: "Great businesses stay invisible when customers cannot find them on Google, maps or social media.",
    solution: "We combine local SEO, content, social and paid campaigns with transparent monthly reporting.",
    features: ["Local & technical SEO", "Google Business Profile", "Social media management", "Paid campaign management", "Content & creative design", "Monthly performance reports"],
    deliverables: ["SEO audit", "Keyword & content plan", "Campaign setup", "Analytics & tracking", "Monthly report"],
    process: std,
    faqs: [
      { q: "Do you guarantee rankings?", a: "No one can honestly guarantee rankings or sales. We focus on best-practice work and transparent reporting." },
      { q: "Is ad spend included in your fee?", a: "No. Service fees and advertising spend are kept separate so you stay in control of your budget." },
    ],
    core: true,
  },
  {
    slug: "channel-management",
    title: "Channel Management Solutions",
    short: "Real-time inventory, rate and availability synchronisation across multiple booking channels and OTAs.",
    icon: "layers",
    accent: "#2563EB",
    tagline: "One update. Every channel in sync.",
    problem: "Manual updates across OTAs cause overbookings, rate mismatches and lost revenue.",
    solution: "A channel manager keeps inventory and rates synchronised in real time across all connected channels.",
    features: ["Two-way OTA connectivity", "Rate & availability sync", "Overbooking prevention", "Bulk updates", "Unified reservations view", "PMS & booking engine integration"],
    deliverables: ["Channel mapping", "Setup & testing", "Rate-plan configuration", "Training", "Support"],
    process: std,
    faqs: [
      { q: "Which channels can be connected?", a: "Connectivity depends on the selected provider. We confirm supported OTAs during consultation." },
    ],
    core: true,
  },
  {
    slug: "custom-saas-cloud",
    title: "Custom SaaS & Cloud Infrastructure",
    short: "Scalable cloud hosting, API integrations and multi-tenant SaaS platforms with ongoing maintenance.",
    icon: "cloud",
    accent: "#0EA5E9",
    tagline: "Built to scale. Hosted to stay up.",
    problem: "Growing products outgrow shared hosting and brittle integrations.",
    solution: "We architect secure, multi-tenant SaaS products and cloud infrastructure with monitoring and backups.",
    features: ["Multi-tenant SaaS architecture", "Cloud hosting & DevOps", "API & third-party integrations", "Role-based access (RBAC)", "OAuth2 / JWT authentication", "Backups & monitoring"],
    deliverables: ["Architecture document", "CI/CD pipeline", "Secure deployment", "Monitoring dashboards", "Runbooks"],
    process: std,
    faqs: [
      { q: "What security standards do you follow?", a: "SSL encryption, RBAC, OAuth2 / JWT authentication, encrypted storage, automated backups and CORS protection." },
    ],
    core: true,
  },
  {
    slug: "travel-tourism",
    title: "Travel & Tourism Solutions",
    short: "Tour planning, itinerary assistance, package enquiries and travel-business websites and tools.",
    icon: "plane",
    accent: "#06B6D4",
    tagline: "From first enquiry to final itinerary.",
    problem: "Travel businesses juggle enquiries, packages and bookings across chat, calls and spreadsheets.",
    solution: "Travel websites, package catalogues and enquiry tracking that convert browsers into travellers.",
    features: ["Tour package websites", "Itinerary assistance", "Booking support", "Enquiry tracking", "Travel CRM tools", "Payment-ready flows"],
    deliverables: ["Package catalogue", "Enquiry forms", "Admin panel", "SEO setup"],
    process: std,
    faqs: [{ q: "Do you show package prices?", a: "Only when prices are current and approved by the business." }],
    core: false,
  },
  {
    slug: "corporate-items",
    title: "Corporate Items & Merchandise",
    short: "Custom T-shirts, mugs, gifting and promotional merchandise with bulk corporate ordering.",
    icon: "gift",
    accent: "#D946EF",
    tagline: "Your brand, on everything that matters.",
    problem: "Branded merchandise is hard to source consistently and on time.",
    solution: "A single partner for custom branding, bulk orders and event merchandise.",
    features: ["Custom T-shirts & apparel", "Branded mugs & gifts", "Event merchandise", "Bulk / corporate orders", "Custom branding", "Delivery coordination"],
    deliverables: ["Design mock-ups", "Sample approval", "Bulk production", "Delivery"],
    process: std,
    faqs: [{ q: "Is there a minimum order quantity?", a: "It varies by item. Share your requirement and we will confirm MOQ and lead time." }],
    core: false,
  },
  {
    slug: "manpower-supply",
    title: "Manpower Supply & Staffing",
    short: "Staffing and recruitment support with separate pathways for employers and candidates.",
    icon: "users",
    accent: "#22C55E",
    tagline: "The right people, ready to contribute.",
    problem: "Hiring reliable talent quickly is hard for growing businesses.",
    solution: "Structured recruitment support with clear role requirements and transparent follow-up.",
    features: ["Employer requirement intake", "Role & skills matching", "Candidate enquiries", "Hospitality & IT staffing", "Follow-up & feedback"],
    deliverables: ["Requirement brief", "Shortlisted profiles", "Interview coordination"],
    process: std,
    faqs: [{ q: "How is candidate data handled?", a: "We collect only necessary information and handle resumes under our Privacy Policy." }],
    core: false,
  },
];

export const coreServices = services.filter((s) => s.core);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
