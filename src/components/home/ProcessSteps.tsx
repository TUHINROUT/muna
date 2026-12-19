import SectionHead from "@/components/ui/SectionHead";
import { Icon } from "@/lib/icons";
import { process } from "@/data/content";

export default function ProcessSteps({ title = "From first call to long-term support" }: { title?: string }) {
  return (
    <section className="section">
      <div className="container">
        <SectionHead center eyebrow="How We Work" title={title} sub="Discover → Plan → Proposal → Delivery → Support, with your approval at every milestone." />
        <div className="steps">
          <span className="steps-line" />
          {process.map((p, i) => (
            <div className="step reveal" key={p.t} style={{ ["--d" as string]: `${i * 110}ms` }}>
              <span className="num">{i + 1}</span>
              <span className="ic"><Icon name={p.icon} size={24} /></span>
              <h3>{p.t}</h3><p>{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
