import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import { PostCard } from "@/components/ui/Cards";
import { getPost, posts } from "@/data/posts";

export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug); if (!p) return {};
  return { title: p.title, description: p.excerpt, openGraph: { type: "article", title: p.title, description: p.excerpt } };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug); if (!p) notFound();
  return (
    <>
      <PageHero eyebrow={p.category} title={p.title} sub={`${new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · ${p.read} read · MUBNEXA Team`} crumbs={[{ label: "Insights", href: "/insights" }, { label: p.category }]} />
      <section className="section">
        <div className="container narrow article">
          <p className="lead reveal">{p.excerpt}</p>
          {p.body.map((t, i) => <p key={i} className="prose reveal">{t}</p>)}
          <div className="article-cta reveal"><b>Need help with this?</b><Link href="/contact" className="btn btn-primary">Talk to our team</Link></div>
        </div>
      </section>
      <section className="section alt"><div className="container"><div className="grid g3">{posts.filter((x) => x.slug !== p.slug).slice(0, 3).map((x, i) => <PostCard key={x.slug} p={x} i={i} />)}</div></div></section>
      <CtaBanner />
    </>
  );
}
