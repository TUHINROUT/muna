import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" sub="Last updated: December 2026" crumbs={[{ label: "Privacy Policy" }]} />
      <section className="section"><div className="container narrow legal">
        <h2>Data we collect</h2><p>Enquiry details (name, phone, email, company, message), resume uploads for candidate applications, chatbot conversations and analytics/cookie data.</p>
        <h2>Why we collect it</h2><p>To respond to enquiries, provide quotations and services, improve our website and, with your consent, share relevant updates.</p>
        <h2>Retention &amp; sharing</h2><p>We keep data only as long as needed for these purposes. We do not sell personal data. We share it only with service providers who help us operate, under confidentiality.</p>
        <h2>Security</h2><p>SSL encryption, role-based access, secure storage and regular backups protect your information.</p>
        <h2>Your rights</h2><p>You may request access, correction or deletion of your data by emailing info@mubnexa.com.</p>
        <p className="notice">This text is a starting template. Please have it reviewed by a qualified professional and approved by MUBNEXA before launch.</p>
      </div></section>
    </>
  );
}
