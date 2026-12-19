import SectionHead from "@/components/ui/SectionHead";
import Faq from "@/components/ui/Faq";
import { faqs } from "@/data/content";
export default function FaqSection({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section className="section alt">
      <div className="container narrow">
        <SectionHead center eyebrow="FAQ" title="Frequently asked questions" sub="Services, process, quotations, timelines and support." />
        <Faq items={items} />
      </div>
    </section>
  );
}
