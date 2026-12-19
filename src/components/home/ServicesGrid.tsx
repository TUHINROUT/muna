import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { ServiceCard } from "@/components/ui/Cards";
import { coreServices } from "@/data/services";

export default function ServicesGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Our Business Services" title="Comprehensive Solutions for Modern Businesses" sub="Six focused verticals, one accountable partner — each with a clear process and enquiry path." />
          <Link href="/services" className="link-arrow big reveal">View All Services <ArrowRight size={18} /></Link>
        </div>
        <div className="grid g3">{coreServices.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div>
      </div>
    </section>
  );
}
