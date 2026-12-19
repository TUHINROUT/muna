"use client";
import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { site, whatsappLink } from "@/data/site";

type Msg = { from: "bot" | "me"; text: string };
// Approved knowledge base — the bot answers only from this list (see spec 9.3)
const kb: { k: string[]; a: string }[] = [
  { k: ["service", "offer", "what do you"], a: "We offer Enterprise IT & Software, Hospitality & PMS, Corporate Consulting, Digital Marketing & Local SEO, Channel Management and Custom SaaS & Cloud." },
  { k: ["pms", "hotel", "channel", "booking"], a: "For hotels we help with PMS, channel manager and booking engine solutions. We disclose whether each solution is owned, partner-provided or implemented by us. Would you like a demo?" },
  { k: ["seo", "marketing", "google"], a: "We provide local SEO, social media, paid campaigns, content and monthly reports. We never guarantee rankings, but we report transparently." },
  { k: ["website", "app", "software", "develop"], a: "We build business websites, web applications, portals and automation. Share your requirement and we will send a proposal." },
  { k: ["price", "cost", "quote", "quotation", "charge"], a: "Pricing depends on scope. Please share your requirement via the contact form or WhatsApp and we will send an itemised proposal." },
  { k: ["contact", "phone", "call", "email", "address", "where"], a: `You can reach us at ${site.phone} or ${site.email}. We are based at ${site.address}.` },
  { k: ["time", "how long", "timeline"], a: "Timelines depend on scope and content readiness. We share an indicative schedule in your proposal." },
];
const quick = ["Our services", "Hotel software", "Get a quote", "Contact details"];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi! I’m MUBNEXA’s automated assistant 🤖. Ask about our services, or choose a topic below." }]);
  const [txt, setTxt] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, open]);

  function ask(q: string) {
    if (!q.trim()) return;
    const l = q.toLowerCase();
    const hit = kb.find((e) => e.k.some((w) => l.includes(w)));
    const reply = hit ? hit.a : "I’m not sure about that one — I don’t want to guess. A team member can help you directly on WhatsApp or by phone.";
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setTimeout(() => setMsgs((m) => [...m, { from: "bot", text: reply }]), 600);
    setTxt("");
  }

  return (
    <>
      <button className={`chat-fab ${open ? "hide" : ""}`} onClick={() => setOpen(true)} aria-label="Open chat assistant"><Bot size={24} /></button>
      <div className={`chat ${open ? "open" : ""}`} role="dialog" aria-label="MUBNEXA assistant" aria-hidden={!open}>
        <div className="chat-head">
          <span className="chat-av"><Bot size={20} /></span>
          <div><b>MUBNEXA Assistant</b><small>Automated chatbot · Online</small></div>
          <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
        </div>
        <div className="chat-body">
          {msgs.map((m, i) => <div key={i} className={`bubble ${m.from}`}>{m.text}</div>)}
          <div ref={end} />
        </div>
        <div className="chat-quick">{quick.map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}
          <a href={whatsappLink("Hello MUBNEXA, I would like to talk to a person.")} target="_blank" rel="noopener noreferrer"><MessageCircle size={13} /> Talk to a person</a></div>
        <form className="chat-input" onSubmit={(e) => { e.preventDefault(); ask(txt); }}>
          <input value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Type your question…" aria-label="Your message" />
          <button aria-label="Send"><Send size={17} /></button>
        </form>
      </div>
    </>
  );
}
