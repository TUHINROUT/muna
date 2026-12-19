import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { PostCard } from "@/components/ui/Cards";
import { posts } from "@/data/posts";
export default function InsightsSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Insights" title="Guides, tips and company updates" sub="Practical reading on hospitality tech, local SEO and business automation." />
          <Link href="/insights" className="link-arrow big reveal">All Articles <ArrowRight size={18} /></Link>
        </div>
        <div className="grid g3">{posts.slice(0, 3).map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}</div>
      </div>
    </section>
  );
}
