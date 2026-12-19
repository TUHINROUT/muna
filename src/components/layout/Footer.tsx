import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { footerLinks, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div className="f-brand">
          <Logo light />
          <p>A technology and business solutions company helping organisations across India innovate, operate and grow digitally.</p>
          <div className="socials">
            <a href={site.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a>
            <a href={site.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer"><Facebook size={18} /></a>
            <a href={site.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><Instagram size={18} /></a>
            <a href={site.social.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer"><Youtube size={18} /></a>
          </div>
        </div>
        <div><h4>Quick Links</h4>{footerLinks.quick.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}</div>
        <div><h4>Our Solutions</h4>{footerLinks.solutions.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}</div>
        <div className="f-contact">
          <h4>Get in Touch</h4>
          <p><MapPin size={16} /> {site.address}</p>
          <a href={`tel:+${site.phoneRaw}`}><Phone size={16} /> {site.phone}</a>
          <a href={`mailto:${site.email}`}><Mail size={16} /> {site.email}</a>
        </div>
      </div>
      <div className="container foot-bottom">
        <span>© {new Date().getFullYear()} MUBNEXA Global Solutions. All Rights Reserved.</span>
        <div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link><Link href="/portals">Portals</Link></div>
      </div>
    </footer>
  );
}
