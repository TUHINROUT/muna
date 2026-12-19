import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <span className="tb-msg">✦ {site.promise} — {site.subPromise}</span>
        <div className="tb-links">
          <a href={`tel:+${site.phoneRaw}`}><Phone size={13} /> {site.phone}</a>
          <a href={`mailto:${site.email}`}><Mail size={13} /> {site.email}</a>
          <span className="tb-loc"><MapPin size={13} /> Bhubaneswar, Odisha</span>
        </div>
      </div>
    </div>
  );
}
