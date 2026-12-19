import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import { ServiceCard } from "@/components/ui/Cards";
import ProcessSteps from "@/components/home/ProcessSteps";
import FaqSection from "@/components/home/FaqSection";
import CtaBanner from "@/components/ui/CtaBanner";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Business Services", description: "Enterprise IT, hospitality PMS, consulting, digital marketing, channel management and SaaS services from MUBNEXA." };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Business Services" title={<>Comprehensive Solutions for <span className="grad-text">Modern Businesses</span></>} sub="Six core verticals plus travel, merchandise and manpower support — each with a clear process and enquiry path." crumbs={[{ label: "Services" }]} />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Core Services" title="Six central business verticals" />
          <div className="grid g3">{services.filter((s) => s.core).map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Additional Offerings" title="More ways we can help" />
          <div className="grid g3">{services.filter((s) => !s.core).map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div>
        </div>
      </section>
      <ProcessSteps />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
