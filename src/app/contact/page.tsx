import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import EnquirySection from "@/components/home/EnquirySection";
import FaqSection from "@/components/home/FaqSection";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us", description: "Contact MUBNEXA Global Solutions in Bhubaneswar, Odisha — enquiry form, WhatsApp, phone and email." };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact & Support" title={<>Let’s talk about your <span className="grad-text">next project</span></>} sub="Send an enquiry, call or WhatsApp us — we usually respond within one business day." crumbs={[{ label: "Contact" }]} />
      <EnquirySection />
      <section className="section tight">
        <div className="container">
          <div className="map-embed reveal">
            <iframe title="MUBNEXA location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} />
          </div>
        </div>
      </section>
      <FaqSection />
    </>
  );
}
