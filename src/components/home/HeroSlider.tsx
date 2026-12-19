"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, PlayCircle } from "lucide-react";
import SlideArt from "@/components/art/SlideArt";

const slides = [
  { tag: "Digital Transformation", pre: "One Business. Multiple Solutions.", hl: "Unlimited Possibilities.", sub: "Your trusted partner in digital transformation, business growth and industry-specific software solutions across India.", cta: { l: "Explore Our Services", h: "/services" }, cta2: { l: "Watch Overview", h: "/about" }, g1: "#2563EB", g2: "#06B6D4" },
  { tag: "Hotel Technology", pre: "Smarter Hotels.", hl: "Happier Guests.", sub: "PMS, channel manager and direct booking engine — one connected stack to run rooms, rates and reservations effortlessly.", cta: { l: "Explore Hotel Solutions", h: "/solutions" }, cta2: { l: "Request a Demo", h: "/contact" }, g1: "#06B6D4", g2: "#22C55E" },
  { tag: "Travel Solutions", pre: "From Enquiry to Itinerary.", hl: "Travel, Simplified.", sub: "Package websites, booking support and enquiry tools that turn curious travellers into confirmed journeys.", cta: { l: "Travel & Tourism", h: "/services/travel-tourism" }, cta2: { l: "Plan With Us", h: "/contact" }, g1: "#8B5CF6", g2: "#D946EF" },
  { tag: "Business Growth", pre: "Be Found. Be Chosen.", hl: "Grow Faster.", sub: "Local SEO, marketing and consulting that bring visibility and qualified leads to Bhubaneswar, Odisha and beyond.", cta: { l: "Grow My Business", h: "/services/digital-marketing-local-seo" }, cta2: { l: "Free Consultation", h: "/contact" }, g1: "#F97316", g2: "#D946EF" },
];
const INTERVAL = 9000; // slow, comfortable autoplay

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), []);
  const active = playing && !hover && !reduced;

  useEffect(() => {
    if (!active) return;
    timer.current = setTimeout(() => go(i + 1), INTERVAL);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [i, active, go]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(i + 1);
    if (e.key === "ArrowLeft") go(i - 1);
  };

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured highlights" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onKeyDown={onKey} tabIndex={0}>
      {slides.map((s, n) => (
        <div key={s.tag} className={`slide ${n === i ? "on" : ""}`} aria-hidden={n !== i} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${slides.length}`}
          style={{ ["--g1" as string]: s.g1, ["--g2" as string]: s.g2 }}>
          <div className="slide-bg"><span className="blob b1" /><span className="blob b2" /><span className="blob b3" /><span className="grid-lines" /></div>
          <div className="container slide-inner">
            <div className="slide-copy">
              <span className="chip-tag">{s.tag}</span>
              <h1>{s.pre}<br /><span className="grad-text">{s.hl}</span></h1>
              <p>{s.sub}</p>
              <div className="hero-actions">
                <Link href={s.cta.h} className="btn btn-primary" tabIndex={n === i ? 0 : -1}>{s.cta.l} <ArrowRight size={18} /></Link>
                <Link href={s.cta2.h} className="btn btn-outline-light" tabIndex={n === i ? 0 : -1}><PlayCircle size={18} /> {s.cta2.l}</Link>
              </div>
            </div>
            <div className="slide-art"><SlideArt kind={n} /></div>
          </div>
        </div>
      ))}
      <div className="hero-controls container">
        <div className="dots" role="tablist" aria-label="Choose slide">
          {slides.map((s, n) => (
            <button key={s.tag} role="tab" aria-selected={n === i} aria-label={`Go to slide ${n + 1}: ${s.tag}`} className={n === i ? "on" : ""} onClick={() => go(n)}>
              <span style={n === i && active ? { animation: `fill ${INTERVAL}ms linear forwards` } : undefined} />
            </button>
          ))}
        </div>
        <div className="arrows">
          <button aria-label="Previous slide" onClick={() => go(i - 1)}><ChevronLeft size={20} /></button>
          <button aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((p) => !p)}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>
          <button aria-label="Next slide" onClick={() => go(i + 1)}><ChevronRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
