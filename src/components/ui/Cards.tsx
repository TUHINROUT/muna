import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { Icon } from "@/lib/icons";
import type { Service } from "@/data/services";
import type { Industry } from "@/data/industries";
import type { Post, Work } from "@/data/posts";
import type { Product } from "@/data/products";
import type { Solution } from "@/data/solutions";

const d = (i: number) => ({ ["--d" as string]: `${i * 80}ms` });
const ac = (c: string) => ({ ["--ac" as string]: c });

export function ServiceCard({ s, i = 0 }: { s: Service; i?: number }) {
  return (
    <Link href={`/services/${s.slug}`} className="card service-card reveal" style={{ ...d(i), ...ac(s.accent) }}>
      <span className="ic"><Icon name={s.icon} size={28} /></span>
      <h3>{s.title}</h3>
      <p>{s.short}</p>
      <span className="more">Explore service <ArrowRight size={16} /></span>
    </Link>
  );
}

export function IndustryCard({ s, i = 0 }: { s: Industry; i?: number }) {
  return (
    <Link href={`/industries/${s.slug}`} className="card industry-card reveal" style={{ ...d(i), ...ac(s.accent) }}>
      <span className="ic"><Icon name={s.icon} size={26} /></span>
      <h3>{s.title}</h3>
      <p>{s.short}</p>
      <ArrowUpRight className="corner" size={20} />
    </Link>
  );
}

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  return (
    <article className="card product-card reveal" style={{ ...d(i), ...ac(p.accent) }}>
      <div className="p-visual"><span className="ic big"><Icon name={p.icon} size={34} /></span><span className="badge">{p.type}</span></div>
      <div className="p-body">
        <small className="cat">{p.category} · {p.industry}</small>
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <div className="p-actions">
          <Link href={p.href} className="link-arrow">Details <ArrowRight size={15} /></Link>
          <Link href="/contact" className="btn btn-sm btn-soft">Enquire</Link>
        </div>
      </div>
    </article>
  );
}

export function SolutionCard({ s, i = 0 }: { s: Solution; i?: number }) {
  return (
    <Link href={`/solutions/${s.slug}`} className="card solution-card reveal" style={{ ...d(i), ...ac(s.accent) }}>
      <span className="ic"><Icon name={s.icon} size={26} /></span>
      <div><h3>{s.title}</h3><p>{s.short}</p></div>
      <ArrowRight size={18} className="go" />
    </Link>
  );
}

export function WorkCard({ w, i = 0 }: { w: Work; i?: number }) {
  return (
    <article className="card work-card reveal" style={{ ...d(i), ...ac(w.accent) }}>
      <div className="w-visual">
        <div className="mock"><i /><i /><i /><div className="mock-body"><b /><b /><b /><span /></div></div>
        <span className="badge">{w.category}</span>
      </div>
      <div className="w-body">
        <h3>{w.title}</h3><p>{w.desc}</p>
        <div className="tags">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
    </article>
  );
}

export function PostCard({ p, i = 0 }: { p: Post; i?: number }) {
  return (
    <Link href={`/insights/${p.slug}`} className="card post-card reveal" style={{ ...d(i), ...ac(p.accent) }}>
      <div className="post-visual"><span className="badge">{p.category}</span><span className="post-glyph">{p.title[0]}</span></div>
      <div className="post-body">
        <small><Clock size={13} /> {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {p.read} read</small>
        <h3>{p.title}</h3><p>{p.excerpt}</p>
        <span className="more">Read more <ArrowRight size={15} /></span>
      </div>
    </Link>
  );
}
