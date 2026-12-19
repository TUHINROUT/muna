import SectionHead from "@/components/ui/SectionHead";
import { Icon } from "@/lib/icons";
import { whyUs } from "@/data/content";

export default function WhyChoose() {
  return (
    <section className="section dark">
      <div className="dark-orb o1" /><div className="dark-orb o2" />
      <div className="container">
        <SectionHead light center eyebrow="Why Choose MUBNEXA" title="A Trusted Technology Partner" sub="Practical benefits that matter — coordinated solutions, honest communication and support that stays with you." />
        <div className="grid g3">
          {whyUs.map((w, i) => (
            <div className="card glass-card reveal" key={w.t} style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="ic"><Icon name={w.icon} size={26} /></span>
              <h3>{w.t}</h3><p>{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
