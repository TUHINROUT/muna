import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Chatbot from "@/components/chat/Chatbot";
import RevealProvider from "@/components/ui/RevealProvider";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "MUBNEXA Global Solutions — IT, Hospitality Software & Business Growth in Bhubaneswar", template: "%s | MUBNEXA Global Solutions" },
  description: "MUBNEXA Global Solutions — enterprise IT & software, hotel PMS, channel manager, booking engine, digital marketing, consulting and SaaS for businesses in Bhubaneswar, Odisha and across India.",
  keywords: ["IT solutions Bhubaneswar", "hotel PMS Odisha", "website development Bhubaneswar", "channel manager India", "digital marketing Odisha"],
  openGraph: { title: "MUBNEXA Global Solutions", description: "One Business. Multiple Solutions. Unlimited Possibilities.", type: "website", url: site.url, siteName: site.name },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#0F172A", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, url: site.url,
  telephone: site.phone, email: site.email, slogan: site.promise,
  address: { "@type": "PostalAddress", streetAddress: "Plot 1257, Nuasahi, Nayapali", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
  founder: site.founder.name, areaServed: ["Bhubaneswar", "Odisha", "India"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="skip">Skip to content</a>
        <TopBar />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Chatbot />
        <RevealProvider />
      </body>
    </html>
  );
}
