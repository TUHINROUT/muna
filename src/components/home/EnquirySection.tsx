import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { site, whatsappLink } from "@/data/site";

export default function EnquirySection() {
  return (
    <section className="section" id="enquiry">
      <div className="container split top">
        <div>
          <SectionHead eyebrow="Get a Proposal" title="Tell us about your business" sub="Share a few details and we will respond with a clear plan. No obligation." />
          <div className="contact-cards">
            <a className="cc reveal" href={`tel:+${site.phoneRaw}`}><Phone size={20} /><div><small>Call us</small><b>{site.phone}</b></div></a>
            <a className="cc reveal" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} /><div><small>WhatsApp</small><b>Chat instantly</b></div></a>
            <a className="cc reveal" href={`mailto:${site.email}`}><Mail size={20} /><div><small>Email</small><b>{site.email}</b></div></a>
            <div className="cc reveal"><MapPin size={20} /><div><small>Visit</small><b>{site.address}</b></div></div>
            <div className="cc reveal"><Clock size={20} /><div><small>Hours</small><b>{site.hours}</b></div></div>
          </div>
        </div>
        <div className="form-card reveal"><EnquiryForm compact /></div>
      </div>
    </section>
  );
}
