import Link from "next/link";

export function LogoMark({ size = 46 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F97316" /><stop offset=".3" stopColor="#D946EF" />
          <stop offset=".6" stopColor="#2563EB" /><stop offset="1" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id="lg-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1D4ED8" /><stop offset="1" stopColor="#06B6D4" /></linearGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill="#fff" stroke="url(#lg-ring)" strokeWidth="5" />
      <path d="M16 44V20l16 17 16-17v24" fill="none" stroke="url(#lg-m)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="MUBNEXA Global Solutions — Home">
      <LogoMark />
      <span className="logo-text">
        <b style={{ color: light ? "#fff" : undefined }}>MUBNEXA</b>
        <i style={{ color: light ? "#CBD5E1" : undefined }}>GLOBAL SOLUTIONS</i>
        <em><u>INNOVATE</u> • <s>CONNECT</s> • <span>GROW</span></em>
      </span>
    </Link>
  );
}
