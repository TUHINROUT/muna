import SectionHead from "@/components/ui/SectionHead";
import { MapPin } from "lucide-react";
import { coverage } from "@/data/content";

export default function Coverage() {
  return (
    <section className="section">
      <div className="container split">
        <div>
          <SectionHead eyebrow="Service Coverage" title="Local authority. National reach." sub="Rooted in Bhubaneswar, serving businesses across Odisha and all of India — with international enquiries welcome." />
          <div className="cov-list">
            {coverage.map((c, i) => (
              <div key={c.t} className="cov reveal" style={{ ["--d" as string]: `${i * 100}ms` }}>
                <span className="cov-n">{c.n}</span><div><b>{c.t}</b><p>{c.d}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="map-card reveal" aria-hidden="true">
          <svg viewBox="0 0 400 420" width="100%">
            {Array.from({ length: 21 }).map((_, r) => Array.from({ length: 19 }).map((__, c) => {
              const x = 10 + c * 20, y = 10 + r * 20;
              const cx = (x - 200) / 170, cy = (y - 200) / 190;
              const inside = (Math.abs(cx) < 1 - Math.abs(cy) * 0.55 && Math.abs(cy) < 1) && !(cx > 0.55 && cy > 0.1);
              return inside ? <circle key={`${r}-${c}`} cx={x} cy={y} r="2.6" fill="#93C5FD" opacity=".85" /> : null;
            }))}
            <circle cx="250" cy="230" r="9" fill="#2563EB" /><circle cx="250" cy="230" r="22" fill="none" stroke="#2563EB" opacity=".4" className="ping" />
          </svg>
          <div className="map-pin"><MapPin size={16} /> Bhubaneswar HQ</div>
          <div className="map-title"><b>Pan India</b><small>Service Coverage</small></div>
        </div>
      </div>
    </section>
  );
}
