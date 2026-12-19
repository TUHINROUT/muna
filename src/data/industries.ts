export type Industry = { slug: string; title: string; icon: string; short: string; websites: string[]; software: string[]; benefits: string[]; accent: string };
export const industries: Industry[] = [
  { slug: "hotels-resorts", title: "Hotels & Resorts", icon: "bed", accent: "#2563EB", short: "Guest houses, lodges, resorts and hospitality businesses.",
    websites: ["Hotel & resort website", "Direct booking website", "Event & banquet pages"], software: ["Hotel PMS", "Channel Manager", "Booking Engine"], benefits: ["More direct bookings", "Real-time inventory", "Smoother operations"] },
  { slug: "schools-universities", title: "Schools & Universities", icon: "graduation", accent: "#8B5CF6", short: "Schools, colleges, coaching centres and institutes.",
    websites: ["Institution website", "Admission portal", "Notice & event pages"], software: ["Admission management", "Student / parent portal", "Fee & enquiry tracking"], benefits: ["Easier admissions", "Better parent communication", "Less paperwork"] },
  { slug: "hospitals-clinics", title: "Hospitals & Clinics", icon: "heart", accent: "#EF4444", short: "Hospitals, clinics, diagnostic centres and doctors.",
    websites: ["Clinic & hospital website", "Doctor profiles", "Appointment enquiry pages"], software: ["Appointment booking", "Patient enquiry CRM", "Reporting dashboards"], benefits: ["Trusted online presence", "Fewer missed calls", "Organised appointments"] },
  { slug: "restaurants-cafes", title: "Restaurants & Cafés", icon: "utensils", accent: "#F97316", short: "Restaurants, cafés, cloud kitchens and bakeries.",
    websites: ["Menu & ordering website", "Table reservation pages", "Cloud kitchen site"], software: ["Restaurant POS", "Order management", "Inventory"], benefits: ["Faster billing", "More repeat orders", "Clear daily reports"] },
  { slug: "travel-tourism", title: "Travel & Tourism", icon: "plane", accent: "#06B6D4", short: "Travel agencies, tour operators and transport businesses.",
    websites: ["Tour package website", "Itinerary pages", "Booking enquiry flow"], software: ["Package management", "Enquiry tracking", "Booking workflows"], benefits: ["More qualified enquiries", "Organised packages", "Faster quotes"] },
  { slug: "real-estate-construction", title: "Real Estate & Construction", icon: "building", accent: "#0EA5E9", short: "Property consultants, builders and facility managers.",
    websites: ["Property listing website", "Project showcase", "Lead capture pages"], software: ["Lead CRM", "Site enquiry tracking", "Project dashboards"], benefits: ["Better lead follow-up", "Professional project pages", "Clear reporting"] },
  { slug: "manufacturing-corporate", title: "Manufacturing & Corporate", icon: "factory", accent: "#64748B", short: "Manufacturers, distributors and professional firms.",
    websites: ["Corporate profile website", "Product catalogue", "Dealer enquiry pages"], software: ["Business automation", "Reporting dashboards", "CRM & invoicing"], benefits: ["Streamlined processes", "Credible brand presence", "Data-driven decisions"] },
  { slug: "startups-enterprises", title: "Start-ups & Enterprises", icon: "rocket", accent: "#D946EF", short: "Founders, SMEs, retailers and growing enterprises.",
    websites: ["Landing pages", "SaaS marketing site", "E-commerce & catalogue"], software: ["Custom web apps", "MVP development", "Multi-tenant SaaS"], benefits: ["Launch faster", "Scale on demand", "Lower technical risk"] },
];
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
