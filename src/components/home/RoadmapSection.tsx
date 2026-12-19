import SectionHead from "@/components/ui/SectionHead";
import { roadmap } from "@/data/content";
export default function RoadmapSection() {
  return (
    <section className="section alt">
      <div className="container">
        <SectionHead center eyebrow="Platform Roadmap" title="A website today. A business platform tomorrow." sub="Our digital ecosystem launches as a high-performance website and grows into an integrated management platform." />
        <div className="grid g3">
          {roadmap.map((r, i) => (
            <div className="card phase reveal" key={r.phase} style={{ ["--d" as string]: `${i * 100}ms` }}>
              <small>{r.phase}</small><h3>{r.t}</h3><p>{r.d}</p><span className="bar"><i style={{ width: `${(i + 1) * 33}%` }} /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
