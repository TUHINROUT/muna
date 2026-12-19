export type Post = { slug: string; title: string; excerpt: string; category: string; date: string; read: string; accent: string; body: string[] };
export const posts: Post[] = [
  { slug: "how-to-choose-hotel-pms", title: "How to choose a hotel PMS: a practical checklist", category: "Hospitality", date: "2026-11-20", read: "6 min", accent: "#2563EB",
    excerpt: "Reservations, housekeeping, billing and reports — what to compare before you select a Property Management System.",
    body: ["A Property Management System sits at the centre of hotel operations. Choosing well saves hours every day and reduces costly errors.", "Start by listing the workflows your team performs daily: reservations, check-in, room allocation, housekeeping, billing and night audit. Then rank them by importance.", "Check integrations. Your PMS should connect smoothly with a channel manager, booking engine and payment gateway.", "Ask about training, support hours and data export. Finally, request a live demo using your own scenarios — not a scripted walkthrough."] },
  { slug: "local-seo-basics-bhubaneswar", title: "Local SEO basics for Bhubaneswar businesses", category: "Digital Marketing", date: "2026-11-05", read: "5 min", accent: "#F97316",
    excerpt: "Google Business Profile, consistent NAP details and helpful local content — where to start.",
    body: ["Local customers search with intent. Appearing on maps and local results can bring high-quality enquiries.", "Claim and verify your Google Business Profile, choose accurate categories, add real photos and keep your name, address and phone consistent everywhere.", "Create genuinely useful content about your services and area. Ask happy customers for honest reviews — never buy them.", "Track calls, direction requests and form submissions monthly to see what works."] },
  { slug: "website-planning-checklist", title: "Website planning checklist before you hire a developer", category: "Web Development", date: "2026-10-22", read: "7 min", accent: "#8B5CF6",
    excerpt: "Goals, content, pages, integrations and budget — get these ready for a faster, smoother build.",
    body: ["The best websites start with clear goals. Decide what action a visitor should take: call, enquire, book or buy.", "Prepare your logo, photos, service descriptions and contact details early. Content delays are the most common cause of late launches.", "List the integrations you need: WhatsApp, email, payments, analytics or CRM.", "Agree on a maintenance plan so the site stays secure and up to date after launch."] },
  { slug: "channel-manager-explained", title: "Channel managers explained: stop overbookings for good", category: "Hospitality", date: "2026-10-08", read: "4 min", accent: "#06B6D4",
    excerpt: "How real-time synchronisation across OTAs protects revenue and saves your front desk hours.",
    body: ["A channel manager updates availability and rates across all connected booking channels in real time.", "When a room sells on one channel, availability is automatically adjusted everywhere else, preventing overbookings.", "It also lets you change rates in bulk, apply restrictions and view all reservations in one inbox.", "Choose one that integrates with your PMS and booking engine for a complete workflow."] },
  { slug: "business-automation-for-smes", title: "Business automation ideas for growing SMEs", category: "Technology", date: "2026-09-25", read: "6 min", accent: "#22C55E",
    excerpt: "Automate enquiries, invoicing and reporting to give your team time back.",
    body: ["Automation does not need to be complicated. Start with repetitive tasks that consume your team's time.", "Lead capture, auto-responders, invoice reminders and weekly reports are quick wins.", "Connect your website forms to a CRM so no enquiry is missed.", "Measure time saved and iterate."] },
  { slug: "direct-bookings-vs-ota", title: "Direct bookings vs OTAs: finding the right balance", category: "Hospitality", date: "2026-09-10", read: "5 min", accent: "#D946EF",
    excerpt: "A booking engine on your own website can reduce commission costs — here is how to start.",
    body: ["OTAs bring visibility but charge commission. Direct bookings improve margin and guest relationship.", "A fast, mobile-friendly booking engine with clear rates and offers encourages guests to book direct.", "Use your website, Google Business Profile and social channels to drive direct traffic.", "Keep OTAs for reach, but make direct the best-value option."] },
];
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export type Work = { slug: string; title: string; category: string; desc: string; tags: string[]; accent: string };
// NOTE: Illustrative showcase entries. Replace with approved, real case studies before launch.
export const works: Work[] = [
  { slug: "resort", title: "Resort Direct-Booking Website", category: "Hospitality", desc: "A fast, mobile-first resort website with booking engine integration and offers.", tags: ["Next.js", "Booking Engine", "SEO"], accent: "#2563EB" },
  { slug: "clinic", title: "Multi-Speciality Clinic Website", category: "Healthcare", desc: "Doctor profiles, appointment enquiry flow and local SEO structure.", tags: ["Website", "Appointments", "Local SEO"], accent: "#EF4444" },
  { slug: "cafe", title: "Café & Cloud Kitchen Ordering", category: "Food Service", desc: "Menu, ordering enquiries and POS-aligned reporting for a growing café brand.", tags: ["Web App", "POS", "Orders"], accent: "#F97316" },
  { slug: "travel", title: "Tour Package Platform", category: "Travel", desc: "Package catalogue, itinerary pages and enquiry tracking for a travel agency.", tags: ["Catalogue", "CRM", "Enquiry"], accent: "#06B6D4" },
  { slug: "school", title: "Institute Admission Portal", category: "Education", desc: "Online admission enquiry, notice board and parent information portal.", tags: ["Portal", "Admissions"], accent: "#8B5CF6" },
  { slug: "saas", title: "Multi-tenant SaaS Dashboard", category: "SaaS", desc: "Role-based dashboards, subscriptions and analytics on scalable cloud infrastructure.", tags: ["SaaS", "Cloud", "RBAC"], accent: "#22C55E" },
];
