import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHero({ eyebrow, title, sub, crumbs = [], children }: { eyebrow: string; title: React.ReactNode; sub?: string; crumbs?: { label: string; href?: string }[]; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <div className="ph-orb o1" /><div className="ph-orb o2" />
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (<span key={c.label}><ChevronRight size={14} />{c.href ? <Link href={c.href}>{c.label}</Link> : <em>{c.label}</em>}</span>))}
        </nav>
        <span className="eyebrow on-dark">{eyebrow}</span>
        <h1>{title}</h1>
        {sub && <p className="lead">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
