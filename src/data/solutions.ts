export type Solution = {
  slug: string; title: string; short: string; icon: string; category: string;
  ownership: string; features: string[]; modules: { t: string; d: string }[]; benefits: string[]; accent: string;
};
export const solutions: Solution[] = [
  {
    slug: "hotel-pms", title: "Hotel PMS Software", short: "Complete hotel operations & management", icon: "bed", category: "Hospitality", accent: "#2563EB",
    ownership: "Implementation / partner solution — vendor disclosed during consultation",
    features: ["Reservations & front desk", "Room status & housekeeping", "Guest profiles", "Billing & invoices", "Night audit & reports", "Role-based access"],
    modules: [
      { t: "Front Desk", d: "Check-in, check-out, room assignment and live room board." },
      { t: "Reservations", d: "Manage bookings, groups, rate plans and availability." },
      { t: "Housekeeping", d: "Task allocation and real-time room cleaning status." },
      { t: "Billing & Reports", d: "Folios, taxes, payments and management dashboards." },
    ],
    benefits: ["Fewer manual errors", "Faster check-ins", "Clear occupancy & revenue reports", "One view of every guest"],
  },
  {
    slug: "channel-manager", title: "Channel Manager", short: "Sync inventory across OTAs in real time", icon: "layers", category: "Hospitality", accent: "#06B6D4",
    ownership: "Implementation / partner solution — vendor disclosed during consultation",
    features: ["Two-way OTA sync", "Rate parity control", "Overbooking protection", "Bulk rate updates", "Reservations inbox", "PMS integration"],
    modules: [
      { t: "Inventory Sync", d: "Availability updated instantly on every connected channel." },
      { t: "Rate Management", d: "Set rules, seasons and restrictions once, push everywhere." },
      { t: "Reservation Inbox", d: "All OTA bookings in one unified view." },
      { t: "Reports", d: "Channel performance and production reports." },
    ],
    benefits: ["No overbookings", "Save hours of manual updates", "Better rate consistency", "Higher OTA visibility"],
  },
  {
    slug: "booking-engine", title: "Online Booking Engine", short: "Direct bookings with payments & offers", icon: "calendar", category: "Hospitality", accent: "#8B5CF6",
    ownership: "Implementation / partner solution — vendor disclosed during consultation",
    features: ["Live availability & rates", "Secure payment gateway", "Offers & promo codes", "Mobile-first booking flow", "Website integration", "Booking confirmations"],
    modules: [
      { t: "Search & Rates", d: "Guests see real-time availability and best direct rates." },
      { t: "Payments", d: "Secure online payment processing with confirmations." },
      { t: "Offers", d: "Promo codes, packages and seasonal offers." },
      { t: "Website Widget", d: "Embeds seamlessly into your hotel website." },
    ],
    benefits: ["Reduce OTA commissions", "Capture direct revenue", "Frictionless mobile booking", "Branded guest experience"],
  },
  {
    slug: "restaurant-pos", title: "Restaurant POS", short: "Billing, orders, inventory & reports", icon: "utensils", category: "Food Service", accent: "#F97316",
    ownership: "Where supported by the selected provider",
    features: ["Fast billing", "Table & KOT management", "Inventory tracking", "Online order integration", "Staff & shift reports", "Sales analytics"],
    modules: [
      { t: "Billing", d: "Quick counter, dine-in and takeaway billing." },
      { t: "Kitchen Orders", d: "KOT routing to kitchen screens or printers." },
      { t: "Inventory", d: "Track stock, wastage and purchase needs." },
      { t: "Reports", d: "Daily, item-wise and staff-wise insights." },
    ],
    benefits: ["Faster service", "Reduced wastage", "Accurate daily reports", "Multi-outlet ready"],
  },
];
export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
