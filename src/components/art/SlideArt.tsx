import { Plane, MapPin, TrendingUp, BedDouble, Check, Code2, Users, Star } from "lucide-react";

function Ring({ pct, color = "#22C55E", size = 86 }: { pct: number; color?: string; size?: number }) {
  const r = 34, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="9" />
      <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 40 40)" />
      <text x="40" y="46" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">{pct}%</text>
    </svg>
  );
}
const bars = [38, 52, 44, 66, 58, 80, 92];

export default function SlideArt({ kind }: { kind: number }) {
  if (kind === 0) return (
    <div className="art a0" aria-hidden="true">
      <div className="glass win">
        <div className="win-bar"><i /><i /><i /><span>app/dashboard.tsx</span></div>
        <pre><code>{`export default function Growth() {
  const leads = useLeads("live");
  return <Dashboard kpis={leads.kpis} />;
}`}</code></pre>
      </div>
      <div className="glass float f1"><Code2 size={18} /><div><b>Custom Software</b><small>Built for your workflow</small></div></div>
      <div className="glass float f2"><Ring pct={78} /><div><b>Efficiency</b><small>Automated ops</small></div></div>
      <div className="glass float f3"><TrendingUp size={18} color="#22C55E" /><div><b>+42%</b><small>Faster response</small></div></div>
    </div>
  );
  if (kind === 1) return (
    <div className="art a1" aria-hidden="true">
      <div className="glass dash">
        <div className="dash-top"><b>Hotel Dashboard</b><span className="pill">Live</span></div>
        <div className="dash-kpis">
          <div><small>Today’s Bookings</small><strong>46 <em>↑12%</em></strong></div>
          <div><small>Occupancy</small><strong>78%</strong></div>
        </div>
        <div className="dash-chart">{bars.map((h, i) => <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 120}ms` }} />)}</div>
      </div>
      <div className="glass float f1"><BedDouble size={18} /><div><b>Room 304 · Ready</b><small>Housekeeping synced</small></div></div>
      <div className="glass float f2"><Ring pct={78} color="#06B6D4" /><div><b>Occupancy</b><small>This week</small></div></div>
      <div className="glass float f3"><Check size={18} color="#22C55E" /><div><b>OTA Sync</b><small>All channels updated</small></div></div>
    </div>
  );
  if (kind === 2) return (
    <div className="art a2" aria-hidden="true">
      <div className="glass map">
        <svg viewBox="0 0 420 260" width="100%" height="100%">
          <defs><linearGradient id="route" x1="0" x2="1"><stop offset="0" stopColor="#06B6D4" /><stop offset="1" stopColor="#D946EF" /></linearGradient></defs>
          {Array.from({ length: 11 }).map((_, r) => Array.from({ length: 18 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={20 + c * 23} cy={20 + r * 22} r="1.8" fill="rgba(255,255,255,.18)" />
          )))}
          <path d="M60 200 C 130 60, 250 60, 350 90" fill="none" stroke="url(#route)" strokeWidth="3" strokeDasharray="7 8" className="route-dash" />
          <circle cx="60" cy="200" r="8" fill="#06B6D4" /><circle cx="60" cy="200" r="16" fill="none" stroke="#06B6D4" opacity=".5" className="ping" />
          <circle cx="350" cy="90" r="8" fill="#D946EF" /><circle cx="350" cy="90" r="16" fill="none" stroke="#D946EF" opacity=".5" className="ping" />
        </svg>
        <span className="map-label l1"><MapPin size={12} /> Bhubaneswar</span>
        <span className="map-label l2"><MapPin size={12} /> Goa</span>
      </div>
      <div className="glass float f1"><Plane size={18} /><div><b>5N / 6D Package</b><small>Flights · Stay · Transfers</small></div></div>
      <div className="glass float f2"><Users size={18} /><div><b>4 Travellers</b><small>Enquiry received</small></div></div>
      <div className="glass float f3"><Star size={18} color="#F59E0B" /><div><b>Itinerary Ready</b><small>Share on WhatsApp</small></div></div>
    </div>
  );
  return (
    <div className="art a3" aria-hidden="true">
      <div className="glass growth">
        <div className="dash-top"><b>Business Growth</b><span className="pill">This quarter</span></div>
        <div className="dash-chart tall">{bars.map((h, i) => <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 120}ms` }} />)}</div>
        <div className="growth-foot"><div><small>Qualified leads</small><strong>+128</strong></div><div><small>Conversion</small><strong>6.4%</strong></div></div>
      </div>
      <div className="glass float f1"><TrendingUp size={18} color="#22C55E" /><div><b>Local SEO</b><small>Top results in Bhubaneswar</small></div></div>
      <div className="glass float f2"><Ring pct={92} color="#F97316" /><div><b>Goals met</b><small>Quarterly roadmap</small></div></div>
      <div className="glass float f3"><Users size={18} /><div><b>New customers</b><small>Across India</small></div></div>
    </div>
  );
}
