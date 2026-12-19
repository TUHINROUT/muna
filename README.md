# MUBNEXA Global Solutions — Website (Next.js 15 · App Router · TypeScript)

Premium corporate website built from the MUBNEXA project specification and website requirements.

## Quick start
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Folder structure
```
src/
  app/                    # routes (App Router)
    page.tsx              # Home — 20+ sections
    about/ services/[slug]/ solutions/[slug]/ industries/[slug]/
    products/ portfolio/ insights/[slug]/ contact/ portals/
    privacy-policy/ terms/ thank-you/ not-found.tsx
    api/enquiry/route.ts  # lead endpoint (validation, honeypot, rate-limit)
    sitemap.ts robots.ts layout.tsx globals.css
  components/
    layout/   Navbar, TopBar, Footer, WhatsAppFloat
    home/     HeroSlider + every homepage section
    ui/       Cards, Faq, Testimonials, Marquee, Counter, PageHero, CtaBanner …
    forms/    EnquiryForm
    chat/     Chatbot (approved-FAQ knowledge base)
    art/      Hero slide illustrations
  data/       site.ts services.ts solutions.ts industries.ts products.ts posts.ts content.ts
  lib/        icons.tsx
public/       icon.svg
```

## Editing content
All copy lives in `src/data/*` — change text, add services, products, posts and FAQs there; pages update automatically.

## Before launch (placeholders to replace)
- `src/data/content.ts` → **testimonials** are SAMPLE text. Replace with genuine, approved ones (or remove the section).
- `src/data/site.ts` → stats (10+ yrs, 500+ clients, 1000+ projects, 99.9%) come from your homepage mock-up; confirm they are accurate. Set verified **social URLs**. Confirm public email (`info@mubnexa.com` vs `mubnexaofficial@gmail.com`).
- `src/data/posts.ts` → **portfolio** entries are illustrative; replace with approved case studies.
- `src/app/api/enquiry/route.ts` → connect SMTP / CRM (see TODO). Currently logs the lead and returns a reference number.
- Replace the SVG logo (`components/ui/Logo.tsx`) with the original brand logo file.
- Privacy & Terms are templates — get them reviewed.
- Add real photos/videos to hero slides if desired.

## Features
Slow cross-fade hero slider (9s, pause/play, keyboard, reduced-motion aware) · testimonial slider · animated counters · filterable product catalogue · FAQ accordions · WhatsApp click-to-chat · FAQ chatbot widget · SEO metadata, JSON-LD, sitemap, robots · fully responsive.
"# muna" 
