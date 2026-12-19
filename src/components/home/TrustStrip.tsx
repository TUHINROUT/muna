import { Icon } from "@/lib/icons";
import { trust } from "@/data/content";
export default function TrustStrip() {
  return (
    <section className="trust">
      <div className="container trust-in">
        {trust.map((t, i) => (<div key={t.t} className="trust-item reveal" style={{ ["--d" as string]: `${i * 90}ms` }}><Icon name={t.icon} size={22} /><span>{t.t}</span></div>))}
      </div>
    </section>
  );
}
