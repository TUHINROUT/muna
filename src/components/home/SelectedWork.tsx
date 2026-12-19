import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { WorkCard } from "@/components/ui/Cards";
import { works } from "@/data/posts";

export default function SelectedWork() {
  return (
    <section className="section">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Selected Work" title="Projects built to perform" sub="A snapshot of the kinds of websites, portals and platforms we create." />
          <Link href="/portfolio" className="link-arrow big reveal">Full Portfolio <ArrowRight size={18} /></Link>
        </div>
        <div className="grid g3">{works.slice(0, 3).map((w, i) => <WorkCard key={w.slug} w={w} i={i} />)}</div>
      </div>
    </section>
  );
}
