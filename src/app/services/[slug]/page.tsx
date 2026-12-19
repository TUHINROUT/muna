import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import EnquiryForm from "@/components/forms/EnquiryForm";
import Faq from "@/components/ui/Faq";
import ProcessSteps from "@/components/home/ProcessSteps";
import CtaBanner from "@/components/ui/CtaBanner";
import { ServiceCard } from "@/components/ui/Cards";
import { Icon } from "@/lib/icons";
import { Check } from "lucide-react";
import { getService, services } from "@/data/services";

export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug); if (!s) return {};
  return { title: s.title, description: s.short };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug); if (!s) notFound();
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow="Service" title={s.title} sub={s.tagline} crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} />
      <section className="section">
        <div className="container split top">
          <div>
            <SectionHead eyebrow="The Challenge" title="Why it matters" />
            <p className="prose reveal"><b>Problem.</b> {s.problem}</p>
            <p className="prose reveal"><b>Solution.</b> {s.solution}</p>
            <h3 className="sub-h reveal">What’s included</h3>
            <div className="feat-grid">{s.features.map((f, i) => (<div key={f} className="feat reveal" style={{ ["--d" as string]: `${i * 50}ms` }}><Check size={18} />{f}</div>))}</div>
            <h3 className="sub-h reveal">Deliverables</h3>
            <ul className="ticks reveal">{s.deliverables.map((f) => <li key={f}><Check size={18} />{f}</li>)}</ul>
          </div>
          <aside className="side-sticky">
            <div className="form-card reveal"><h3>Request a proposal</h3><p className="muted">Tell us your requirement for {s.title}.</p><EnquiryForm compact defaultService={s.title.split(" &")[0]} /></div>
          </aside>
        </div>
      </section>
      <ProcessSteps title="How this service is delivered" />
      <section className="section alt"><div className="container narrow"><SectionHead center eyebrow="FAQ" title="Common questions" /><Faq items={s.faqs} /></div></section>
      <section className="section"><div className="container"><SectionHead eyebrow="Related" title="Explore more services" /><div className="grid g3">{related.map((r, i) => <ServiceCard key={r.slug} s={r} i={i} />)}</div></div></section>
      <CtaBanner />
    </>
  );
}
