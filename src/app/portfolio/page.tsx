import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { WorkCard } from "@/components/ui/Cards";
import CtaBanner from "@/components/ui/CtaBanner";
import { works } from "@/data/posts";

export const metadata: Metadata = { title: "Portfolio", description: "Selected websites, portals and platforms by MUBNEXA Global Solutions." };

export default function Portfolio() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title={<>Work that <span className="grad-text">performs</span></>} sub="Illustrative project types. Client names and screenshots are shown only with permission." crumbs={[{ label: "Portfolio" }]} />
      <section className="section"><div className="container"><div className="grid g3">{works.map((w, i) => <WorkCard key={w.slug} w={w} i={i} />)}</div></div></section>
      <CtaBanner />
    </>
  );
}
