import { NextResponse } from "next/server";

// Simple in-memory rate limit (replace with Redis/Upstash in production)
const hits = new Map<string, number[]>();
const LIMIT = 5; const WINDOW = 10 * 60 * 1000;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, string>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }

  if (body.website) return NextResponse.json({ ok: true, ref: "MBX-000000" }); // honeypot: silently accept bots
  const name = String(body.name ?? "").trim(); const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim(); const message = String(body.message ?? "").trim();
  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || !/^[0-9+\s-]{8,16}$/.test(phone) || message.length < 10 || !body.consent)
    return NextResponse.json({ error: "Please complete all required fields correctly." }, { status: 422 });

  const ref = "MBX-" + Math.floor(100000 + Math.random() * 900000);
  const lead = { ref, name, email, phone, company: body.company, city: body.city, service: body.service, message, source: body.sourcePage, at: new Date().toISOString(), status: "New" };

  // TODO (integration): store in database/CRM + send emails via SMTP/transactional provider.
  // 1) acknowledgement email to visitor  2) detailed alert to process.env.LEAD_NOTIFY_EMAIL
  console.log("[MUBNEXA lead]", lead);

  return NextResponse.json({ ok: true, ref });
}
