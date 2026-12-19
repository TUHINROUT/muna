import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { PostCard } from "@/components/ui/Cards";
import CtaBanner from "@/components/ui/CtaBanner";
import { posts } from "@/data/posts";

export const metadata: Metadata = { title: "Insights & Blog", description: "Guides on hotel technology, local SEO, websites and business automation." };

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Insights" title={<>Ideas to help you <span className="grad-text">grow</span></>} sub="Practical guides on hospitality technology, local SEO, websites and automation." crumbs={[{ label: "Insights" }]} />
      <section className="section"><div className="container"><div className="grid g3">{posts.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}</div></div></section>
      <CtaBanner />
    </>
  );
}
