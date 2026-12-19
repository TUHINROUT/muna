import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
export const metadata: Metadata = { title: "Terms & Conditions" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" sub="Last updated: December 2026" crumbs={[{ label: "Terms & Conditions" }]} />
      <section className="section"><div className="container narrow legal">
        <h2>Use of this website</h2><p>Content is provided for general information about MUBNEXA Global Solutions and its services.</p>
        <h2>Service scope</h2><p>Services are delivered according to a written proposal or agreement. Scope, deliverables and timelines are defined per project.</p>
        <h2>Quotations</h2><p>Quotations are valid for the period stated in the proposal. Advertising spend is separate from service fees.</p>
        <h2>Payments &amp; cancellation</h2><p>Payment milestones and cancellation terms are as approved in the project agreement.</p>
        <h2>No guarantees</h2><p>We do not guarantee search rankings, leads or sales results.</p>
        <p className="notice">This text is a starting template. Please have it reviewed by a qualified professional and approved by MUBNEXA before launch.</p>
      </div></section>
    </>
  );
}
