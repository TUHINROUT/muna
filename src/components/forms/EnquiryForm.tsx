"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";

const interests = ["Enterprise IT & Software", "Hospitality & PMS", "Corporate Consulting", "Digital Marketing & SEO", "Channel Management", "Custom SaaS & Cloud", "Travel & Tourism", "Corporate Items", "Manpower Supply", "Other"];

export default function EnquiryForm({ compact = false, defaultService = "" }: { compact?: boolean; defaultService?: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading"); setErr("");
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    fd.sourcePage = window.location.pathname;
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fd) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      router.push(`/thank-you?ref=${data.ref}`);
    } catch (x) { setErr((x as Error).message); setState("error"); }
  }

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate={false}>
      <div className="row">
        <label>Full name<input name="name" required minLength={2} placeholder="Your name" autoComplete="name" /></label>
        <label>Phone / WhatsApp<input name="phone" required pattern="[0-9+\s\-]{8,16}" placeholder="+91 …" autoComplete="tel" /></label>
      </div>
      <div className="row">
        <label>Email<input name="email" type="email" required placeholder="you@company.com" autoComplete="email" /></label>
        {!compact && <label>Company / Business<input name="company" placeholder="Business name" autoComplete="organization" /></label>}
        {compact && <label>City<input name="city" placeholder="e.g. Bhubaneswar" /></label>}
      </div>
      <label>Service of interest
        <select name="service" defaultValue={defaultService || interests[0]}>{interests.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label>How can we help?<textarea name="message" rows={compact ? 3 : 4} required minLength={10} placeholder="Tell us about your business and requirement…" /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label className="consent"><input type="checkbox" name="consent" required /> <span>I agree to be contacted about my enquiry and accept the <a href="/privacy-policy">Privacy Policy</a>.</span></label>
      {state === "error" && <p className="form-err" role="alert">{err}</p>}
      <button className="btn btn-primary btn-lg" disabled={state === "loading"}>
        {state === "loading" ? <><Loader2 className="spin" size={18} /> Sending…</> : <>Get a Proposal <ArrowRight size={18} /></>}
      </button>
    </form>
  );
}
