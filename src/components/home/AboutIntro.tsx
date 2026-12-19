import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { LogoMark } from "@/components/ui/Logo";
import { site } from "@/data/site";

export default function AboutIntro() {
  return (
    <section className="section alt">
      <div className="container split">
        <div className="about-visual reveal">
          <div className="av-card main">
            <LogoMark size={96} />
            <h3>{site.promise}</h3>
            <p>{site.subPromise}</p>
          </div>
          <div className="av-card f1"><b>Bhubaneswar</b><small>Headquarters</small></div>
          <div className="av-card f2"><b>Pan-India</b><small>Service coverage</small></div>
          <div className="av-ring" />
        </div>
        <div>
          <SectionHead eyebrow="About MUBNEXA" title="A growth and technology partner you can trust" sub="MUBNEXA Global Solutions is a multi-sector enterprise providing technology, consulting and management solutions to businesses in Bhubaneswar, Odisha and across India." />
          <ul className="ticks reveal">
            {["Business-first approach with clear, honest communication", "Industry-specific software for hospitality, education, healthcare and more", "Transparent about owned, partner and integrated solutions", "Led by founders who stay hands-on with every client"].map((t) => <li key={t}><Check size={18} />{t}</li>)}
          </ul>
          <div className="founders reveal">
            <div><span className="avatar">M</span><b>{site.founder.name}</b><small>{site.founder.role}</small></div>
            <div><span className="avatar alt">D</span><b>{site.cofounder.name}</b><small>{site.cofounder.role}</small></div>
          </div>
          <Link href="/about" className="btn btn-primary reveal">Our Story <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}
