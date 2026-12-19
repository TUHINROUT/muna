"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { nav } from "@/data/site";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sub, setSub] = useState<string | null>(null);

  useEffect(() => { setOpen(false); setSub(null); }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-in">
        <Logo />
        <nav className="nav-links" aria-label="Main navigation">
          {nav.map((n) => (
            <div className="nav-item" key={n.label}>
              <Link href={n.href} className={active(n.href) ? "active" : ""}>{n.label}{n.children && <ChevronDown size={14} />}</Link>
              {n.children && (
                <div className="dropdown">
                  {n.children.map((c) => (
                    <Link key={c.href + c.label} href={c.href}><b>{c.label}</b><small>{c.desc}</small></Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <Link href="/contact" className="btn btn-primary nav-cta">Get in Touch <ArrowRight size={16} /></Link>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <div className={`mobile ${open ? "open" : ""}`}>
        {nav.map((n) => (
          <div key={n.label} className="m-group">
            <div className="m-row">
              <Link href={n.href}>{n.label}</Link>
              {n.children && <button aria-label={`Toggle ${n.label}`} onClick={() => setSub(sub === n.label ? null : n.label)}><ChevronDown size={18} className={sub === n.label ? "flip" : ""} /></button>}
            </div>
            {n.children && sub === n.label && <div className="m-sub">{n.children.map((c) => <Link key={c.href + c.label} href={c.href}>{c.label}</Link>)}</div>}
          </div>
        ))}
        <Link href="/contact" className="btn btn-primary btn-lg">Get a Proposal <ArrowRight size={18} /></Link>
      </div>
    </header>
  );
}
