import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHead from "@/components/ui/SectionHead";
import SolutionsHub from "@/components/home/SolutionsHub";
import { SolutionCard } from "@/components/ui/Cards";
import RoadmapSection from "@/components/home/RoadmapSection";
import CtaBanner from "@/components/ui/CtaBanner";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = { title: "Solutions Hub", description: "Hotel PMS, channel manager, booking engine and restaurant POS solutions implemented by MUBNEXA." };

export default function Solutions() {
  return (
    <>
      <PageHero eyebrow="Solutions Hub" title={<>Powerful Products for <span className="grad-text">Modern Operations</span></>} sub="Industry-ready platforms that streamline operations, boost efficiency and deliver better customer experiences." crumbs={[{ label: "Solutions" }]} />
      <SolutionsHub />
      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Transparency" title="Owned, partner or integrated — always disclosed" sub="We clearly state whether a solution is a MUBNEXA-owned product, a third-party / reseller offering or an integration before you commit." />
          <div className="grid g2">{solutions.map((s, i) => <SolutionCard key={s.slug} s={s} i={i} />)}</div>
        </div>
      </section>
      <RoadmapSection />
      <CtaBanner />
    </>
  );
}
