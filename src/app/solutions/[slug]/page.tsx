import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import EnquiryForm from "@/components/forms/EnquiryForm";
import CtaBanner from "@/components/ui/CtaBanner";
import { SolutionCard } from "@/components/ui/Cards";
import { Check, Info } from "lucide-react";
import { getSolution, solutions } from "@/data/solutions";

export function generateStaticParams() { return solutions.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSolution((await params).slug); if (!s) return {};
  return { title: s.title, description: s.short };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution((await params).slug); if (!s) notFound();
  return (
    <>
      <PageHero eyebrow={s.category} title={s.title} sub={s.short} crumbs={[{ label: "Solutions", href: "/solutions" }, { label: s.title }]} />
      <section className="section">
        <div className="container split top">
          <div>
            <div className="notice reveal"><Info size={18} /> <span><b>Solution type:</b> {s.ownership}</span></div>
            <SectionHead eyebrow="Modules" title="What you get" />
            <div className="grid g2">{s.modules.map((m, i) => (<div className="card reveal" key={m.t} style={{ ["--d" as string]: `${i * 80}ms`, ["--ac" as string]: s.accent }}><h3>{m.t}</h3><p>{m.d}</p></div>))}</div>
            <h3 className="sub-h reveal">Key features</h3>
            <div className="feat-grid">{s.features.map((f) => (<div key={f} className="feat reveal"><Check size={18} />{f}</div>))}</div>
            <h3 className="sub-h reveal">Business benefits</h3>
            <ul className="ticks reveal">{s.benefits.map((f) => <li key={f}><Check size={18} />{f}</li>)}</ul>
          </div>
          <aside className="side-sticky"><div className="form-card reveal"><h3>Request a demo</h3><p className="muted">Share your details and preferred contact time.</p><EnquiryForm compact defaultService="Hospitality & PMS" /></div></aside>
        </div>
      </section>
      <section className="section alt"><div className="container"><SectionHead eyebrow="More Solutions" title="Explore the rest of the hub" /><div className="grid g2">{solutions.filter((x) => x.slug !== s.slug).map((x, i) => <SolutionCard key={x.slug} s={x} i={i} />)}</div></div></section>
      <CtaBanner />
    </>
  );
}
