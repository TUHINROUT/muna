import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";

export default function CtaBanner({ title = "Let’s Build the Next Chapter of Your Business", sub = "Get in touch with our team and discover how MUBNEXA can help you grow, automate and scale." }: { title?: string; sub?: string }) {
  return (
    <section className="section tight">
      <div className="container">
        <div className="cta-banner reveal">
          <div className="cta-glow" />
          <div>
            <h2>{title}</h2>
            <p>{sub}</p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="btn btn-white">Schedule a Consultation <ArrowRight size={18} /></Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light"><MessageCircle size={18} /> WhatsApp Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
