export const site = {
  name: "MUBNEXA Global Solutions",
  short: "MUBNEXA",
  tagline: "INNOVATE • CONNECT • GROW",
  promise: "Your Growth, Our Mission",
  subPromise: "Smart Solutions for a Stronger Tomorrow",
  url: "https://www.mubnexa.com",
  email: "info@mubnexa.com",
  emailFallback: "mubnexaofficial@gmail.com",
  phone: "+91 82607 06887",
  phoneRaw: "918260706887",
  address: "Plot 1257, Nuasahi, Nayapali, Bhubaneswar, Odisha, India",
  city: "Bhubaneswar, Odisha, India",
  hours: "Mon – Sat · 9:30 AM – 7:00 PM IST",
  founder: { name: "Muna Naik", role: "Founder & CEO" },
  cofounder: { name: "Dipu Naik", role: "Co-founder & COO" },
  // TODO: replace with verified official profile URLs before launch
  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
  },
};

export const whatsappLink = (msg = "Hello MUBNEXA, I would like to know more about your services.") =>
  `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Enterprise IT & Software", href: "/services/enterprise-it-software", desc: "Websites, apps & automation" },
      { label: "Hospitality & PMS", href: "/services/hospitality-pms", desc: "Hotel & property systems" },
      { label: "Corporate Consulting", href: "/services/corporate-consulting", desc: "Strategy, compliance, growth" },
      { label: "Digital Marketing & SEO", href: "/services/digital-marketing-local-seo", desc: "Be found in Odisha & India" },
      { label: "Channel Management", href: "/services/channel-management", desc: "Real-time OTA sync" },
      { label: "Custom SaaS & Cloud", href: "/services/custom-saas-cloud", desc: "Scalable cloud platforms" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Hotel PMS", href: "/solutions/hotel-pms", desc: "Complete hotel operations" },
      { label: "Channel Manager", href: "/solutions/channel-manager", desc: "Sync inventory across OTAs" },
      { label: "Booking Engine", href: "/solutions/booking-engine", desc: "Direct bookings & payments" },
      { label: "Restaurant POS", href: "/solutions/restaurant-pos", desc: "Billing, orders, inventory" },
    ],
  },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/insights", children: [
      { label: "Insights & Blog", href: "/insights", desc: "Guides and explainers" },
      { label: "Portfolio", href: "/portfolio", desc: "Selected work" },
      { label: "Products", href: "/products", desc: "Solutions catalogue" },
      { label: "Customer Portal", href: "/portals", desc: "Login & registration" },
  ] },
];

export const footerLinks = {
  quick: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Solutions Hub", href: "/solutions" },
    { label: "Industries", href: "/industries" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ],
  solutions: [
    { label: "Hotel PMS", href: "/solutions/hotel-pms" },
    { label: "Channel Manager", href: "/solutions/channel-manager" },
    { label: "Booking Engine", href: "/solutions/booking-engine" },
    { label: "Restaurant POS", href: "/solutions/restaurant-pos" },
    { label: "Custom SaaS", href: "/services/custom-saas-cloud" },
    { label: "Cloud Services", href: "/services/custom-saas-cloud" },
  ],
};

export const stats = [
  { value: 10, suffix: "+", label: "Years of Experience", icon: "calendar" },
  { value: 500, suffix: "+", label: "Happy Clients", icon: "users" },
  { value: 1000, suffix: "+", label: "Successful Projects", icon: "layers" },
  { value: 99.9, suffix: "%", label: "System Uptime", icon: "shield", decimals: 1 },
];
