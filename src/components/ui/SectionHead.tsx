export default function SectionHead({ eyebrow, title, sub, center = false, light = false }: { eyebrow: string; title: React.ReactNode; sub?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`section-head reveal ${center ? "center" : ""} ${light ? "light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}
