import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import EnquiryForm from "@/components/forms/EnquiryForm";
import CtaBanner from "@/components/ui/CtaBanner";
import { Icon } from "@/lib/icons";
import { Check } from "lucide-react";
import { getIndustry, industries } from "@/data/industries";

export function generateStaticParams() { return industries.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getIndustry((await params).slug); if (!s) return {};
  return { title: `${s.title} Software & Websites`, description: s.short };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getIndustry((await params).slug); if (!s) notFound();
  const col = (title: string, items: string[]) => (
    <div className="card reveal" style={{ ["--ac" as string]: s.accent }}><h3>{title}</h3><ul className="ticks">{items.map((f) => <li key={f}><Check size={18} />{f}</li>)}</ul></div>
  );
  return (
    <>
      <PageHero eyebrow="Industry" title={s.title} sub={s.short} crumbs={[{ label: "Industries", href: "/industries" }, { label: s.title }]} />
      <section className="section">
        <div className="container split top">
          <div>
            <SectionHead eyebrow={s.title} title="Websites, software and benefits" />
            <div className="grid g1">{col("Website examples", s.websites)}{col("Software options", s.software)}{col("Business benefits", s.benefits)}</div>
          </div>
          <aside className="side-sticky"><div className="form-card reveal"><h3>Tell us about your business</h3><p className="muted">A tailored enquiry for {s.title}.</p><EnquiryForm compact /></div></aside>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
