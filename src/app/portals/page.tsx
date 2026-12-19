"use client";
import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import { Lock, Users, Briefcase } from "lucide-react";

export default function Portals() {
  const [tab, setTab] = useState<"customer" | "partner" | "register">("customer");
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow="Portals" title={<>Customer &amp; Partner <span className="grad-text">Portals</span></>} sub="Secure access to service tracking, invoices, support tickets, referrals and documents. Launching in Phase 2." crumbs={[{ label: "Portals" }]} />
      <section className="section">
        <div className="container split top">
          <div className="portal-info">
            <div className="card reveal"><span className="ic"><Users size={24} /></span><h3>Customer Portal</h3><p>Profile management, active service tracking, invoice downloads and support tickets.</p></div>
            <div className="card reveal"><span className="ic"><Briefcase size={24} /></span><h3>Partner Portal</h3><p>Vendor onboarding, referral tracking, commission management and document sharing.</p></div>
            <div className="card reveal"><span className="ic"><Lock size={24} /></span><h3>Security standard</h3><p>Role-based access control, OAuth2 / JWT authentication and encrypted data storage.</p></div>
          </div>
          <div className="form-card reveal">
            <div className="tabs" role="tablist">{(["customer", "partner", "register"] as const).map((t) => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => { setTab(t); setSent(false); }}>{t === "register" ? "Register" : `${t[0].toUpperCase()}${t.slice(1)} Login`}</button>)}</div>
            {sent ? <p className="notice">Portal authentication will be enabled in Phase 2. We have noted your interest — our team will contact you at launch.</p> : (
              <form className="enquiry" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                {tab === "register" && <label>Full name<input required placeholder="Your name" /></label>}
                <label>Email<input type="email" required placeholder="you@company.com" /></label>
                <label>Password<input type="password" required minLength={8} placeholder="••••••••" /></label>
                <button className="btn btn-primary btn-lg">{tab === "register" ? "Create account" : "Sign in"}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
