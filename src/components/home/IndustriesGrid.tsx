import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { IndustryCard } from "@/components/ui/Cards";
import { industries } from "@/data/industries";

export default function IndustriesGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Industries We Serve" title="Solutions for Every Industry" sub="Tailored digital and software solutions for diverse business sectors across India." />
          <Link href="/industries" className="link-arrow big reveal">All Industries <ArrowRight size={18} /></Link>
        </div>
        <div className="grid g4">{industries.map((s, i) => <IndustryCard key={s.slug} s={s} i={i} />)}</div>
      </div>
    </section>
  );
}
