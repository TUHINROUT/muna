import SectionHead from "@/components/ui/SectionHead";
import Testimonials from "@/components/ui/Testimonials";
export default function TestimonialsSection() {
  return (
    <section className="section alt">
      <div className="container">
        <SectionHead center eyebrow="Customer Voices" title="What our customers say" sub="Real conversations, real outcomes — shown with each customer’s approval." />
        <Testimonials />
      </div>
    </section>
  );
}
