"use client";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const [per, setPer] = useState(3);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    const f = () => setPer(window.innerWidth < 700 ? 1 : window.innerWidth < 1050 ? 2 : 3);
    f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f);
  }, []);
  const pages = Math.ceil(testimonials.length / per);
  const cur = Math.min(page, pages - 1);
  const go = useCallback((n: number) => setPage((n + pages) % pages), [pages]);
  useEffect(() => {
    if (hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(cur + 1), 8000); return () => clearTimeout(t);
  }, [cur, hover, go]);

  return (
    <div className="t-wrap" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="t-viewport">
        <div className="t-track" style={{ transform: `translateX(-${cur * 100}%)` }}>
          {Array.from({ length: pages }).map((_, p) => (
            <div className="t-page" key={p} style={{ gridTemplateColumns: `repeat(${per}, 1fr)` }}>
              {testimonials.slice(p * per, p * per + per).map((t) => (
                <figure className="t-card" key={t.name + t.role} style={{ ["--ac" as string]: t.color }}>
                  <Quote className="q" size={34} />
                  <div className="stars" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: t.rating }).map((_, k) => <Star key={k} size={16} fill="#F59E0B" color="#F59E0B" />)}</div>
                  <blockquote>“{t.text}”</blockquote>
                  <figcaption>
                    <span className="avatar">{t.name[0]}</span>
                    <span><b>{t.name}</b><small>{t.role}</small></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="t-nav">
        <button aria-label="Previous testimonials" onClick={() => go(cur - 1)}><ChevronLeft size={20} /></button>
        <div className="t-dots">{Array.from({ length: pages }).map((_, n) => <button key={n} aria-label={`Page ${n + 1}`} className={n === cur ? "on" : ""} onClick={() => go(n)} />)}</div>
        <button aria-label="Next testimonials" onClick={() => go(cur + 1)}><ChevronRight size={20} /></button>
      </div>
    </div>
  );
}
