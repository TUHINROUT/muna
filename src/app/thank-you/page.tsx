import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";

export const metadata = { title: "Thank You", robots: { index: false } };

export default async function ThankYou({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  return (
    <section className="section" style={{ minHeight: "65vh" }}>
      <div className="container narrow thanks reveal in">
        <CheckCircle2 size={72} color="#22C55E" />
        <h1>Thank you!</h1>
        <p className="lead">Your enquiry has been received{ref ? <> — reference <b>{ref}</b></> : ""}. Our team will contact you shortly.</p>
        <div className="steps-mini">
          <div><b>1</b> We review your requirement</div><div><b>2</b> A specialist contacts you</div><div><b>3</b> You receive a clear proposal</div>
        </div>
        <div className="hero-actions center">
          <Link href="/" className="btn btn-primary">Back to Home</Link>
          <a href={whatsappLink(`Hello MUBNEXA, my enquiry reference is ${ref ?? ""}.`)} className="btn btn-soft" target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Continue on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
