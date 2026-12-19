import Marquee from "@/components/ui/Marquee";
import { tech } from "@/data/content";
export default function TechMarquee() {
  return (
    <section className="section tight alt marquee-sec">
      <div className="container"><p className="marquee-label reveal">Technologies &amp; integrations we work with</p></div>
      <Marquee items={tech} />
      <Marquee items={[...tech].reverse()} reverse />
    </section>
  );
}
