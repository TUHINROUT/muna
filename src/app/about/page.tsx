import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import ProcessSteps from "@/components/home/ProcessSteps";
import Coverage from "@/components/home/Coverage";
import StatsStrip from "@/components/home/StatsStrip";
import CtaBanner from "@/components/ui/CtaBanner";
import { Icon } from "@/lib/icons";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About Us", description: "MUBNEXA Global Solutions — a multi-sector technology, consulting and management partner based in Bhubaneswar, Odisha." };

const values = [
  { icon: "handshake", t: "Trust", d: "We say what we can deliver — and disclose what is partner-provided." },
  { icon: "rocket", t: "Innovation", d: "Modern technology applied to real business problems." },
  { icon: "headset", t: "Responsiveness", d: "Clear communication and dependable support." },
  { icon: "target", t: "Results", d: "Measurable outcomes, not just deliverables." },
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title={<>Your Growth, <span className="grad-text">Our Mission</span></>} sub="A multi-sector enterprise providing technology, consulting and management solutions — rooted in Bhubaneswar, built for India." crumbs={[{ label: "About" }]} />
      <StatsStrip />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Our Story" title="One business. Multiple solutions." />
            <p className="prose reveal">MUBNEXA Global Solutions was built on a simple idea: growing businesses should not need five different vendors to modernise. We combine software development, hospitality technology, digital marketing, consulting and cloud services under one accountable team.</p>
            <p className="prose reveal">Our digital identity is structured around trust, modern innovation and a seamless user experience — and our brand position is clear: local authority in Odisha with national scalability across India.</p>
          </div>
          <div className="mv">
            <div className="card reveal"><span className="ic"><Icon name="target" size={24} /></span><h3>Mission</h3><p>Deliver smart, reliable solutions that help businesses operate efficiently and grow confidently.</p></div>
            <div className="card reveal"><span className="ic"><Icon name="rocket" size={24} /></span><h3>Vision</h3><p>To be the most trusted growth and technology partner for businesses across India.</p></div>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead center eyebrow="Our Values" title="What guides every project" />
          <div className="grid g4">{values.map((v, i) => (<div className="card reveal" key={v.t} style={{ ["--d" as string]: `${i * 80}ms` }}><span className="ic"><Icon name={v.icon} size={24} /></span><h3>{v.t}</h3><p>{v.d}</p></div>))}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Leadership" title="Led by founders who stay hands-on" />
          <div className="grid g2 leaders">
            {[site.founder, site.cofounder].map((p, i) => (
              <div className="card leader reveal" key={p.name}>
                <span className={`avatar xl ${i ? "alt" : ""}`}>{p.name[0]}</span>
                <h3>{p.name}</h3><small>{p.role}</small>
                <p>Guiding MUBNEXA’s vision of practical, trustworthy and scalable business solutions. {/* TODO: add approved biography & photo */}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProcessSteps title="How we work with you" />
      <Coverage />
      <CtaBanner />
    </>
  );
}
