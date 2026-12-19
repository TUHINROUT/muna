import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { SolutionCard } from "@/components/ui/Cards";
import { solutions } from "@/data/solutions";
import { LogoMark } from "@/components/ui/Logo";

const bars = [30, 44, 40, 62, 55, 78, 70, 90];
export default function SolutionsHub() {
  return (
    <section className="section">
      <div className="container hub">
        <div className="hub-copy">
          <SectionHead eyebrow="Solutions Hub" title="Powerful Products for Modern Operations" sub="Industry-ready platforms that streamline operations, boost efficiency and deliver better customer experiences." />
          <Link href="/solutions" className="btn btn-primary reveal">Explore Our Products <ArrowRight size={18} /></Link>
        </div>
        <div className="laptop reveal" aria-hidden="true">
          <div className="screen">
            <aside><LogoMark size={22} />{["Dashboard", "Bookings", "Inventory", "Reports", "Settings"].map((x, i) => <span key={x} className={i === 0 ? "on" : ""}>{x}</span>)}</aside>
            <div className="scr-main">
              <div className="scr-title">Dashboard</div>
              <div className="scr-kpis"><div><small>Today’s Bookings</small><b>46 <em>↑12%</em></b></div><div><small>Occupancy</small><b>78%</b></div></div>
              <div className="scr-row">
                <div className="scr-bars">{bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div>
                <svg viewBox="0 0 42 42" className="scr-ring"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#E2E8F0" strokeWidth="5" /><circle cx="21" cy="21" r="15.9" fill="none" stroke="#22C55E" strokeWidth="5" strokeDasharray="78 22" strokeDashoffset="25" /><text x="21" y="24" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0F172A">78%</text></svg>
              </div>
            </div>
          </div>
          <div className="base" />
        </div>
        <div className="hub-list">{solutions.map((s, i) => <SolutionCard key={s.slug} s={s} i={i} />)}</div>
      </div>
    </section>
  );
}
