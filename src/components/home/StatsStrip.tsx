import Counter from "@/components/ui/Counter";
import { Icon } from "@/lib/icons";
import { stats } from "@/data/site";

export default function StatsStrip() {
  return (
    <section className="stats-wrap">
      <div className="container">
        <div className="stats reveal">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="ic"><Icon name={s.icon === "calendar" ? "calendar" : s.icon} size={28} /></span>
              <div><strong><Counter to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} /></strong><small>{s.label}</small></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
