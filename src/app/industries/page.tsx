import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import { IndustryCard } from "@/components/ui/Cards";
import CtaBanner from "@/components/ui/CtaBanner";
import { industries } from "@/data/industries";

export const metadata: Metadata = { title: "Industries We Serve", description: "Websites, web applications and business software for hotels, schools, hospitals, restaurants, travel, real estate and more." };

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries We Serve" title={<>Solutions for <span className="grad-text">Every Industry</span></>} sub="We help different business models choose the right website, application or software. Don’t see yours? Tell us about your business." crumbs={[{ label: "Industries" }]} />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Sectors" title="Tailored for how your industry works" sub="These are sectors we serve or intend to serve — not a list of signed customers." />
          <div className="grid g4">{industries.map((s, i) => <IndustryCard key={s.slug} s={s} i={i} />)}</div>
        </div>
      </section>
      <CtaBanner title="Don’t see your industry?" sub="Tell us about your business and we will recommend the right website, application or software." />
    </>
  );
}
