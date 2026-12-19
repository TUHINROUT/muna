import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProductCatalogue from "@/components/ui/ProductCatalogue";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = { title: "Products & Solutions Catalogue", description: "Filterable catalogue of websites, web applications, hotel PMS, channel manager, booking engine and business software." };

export default function Products() {
  return (
    <>
      <PageHero eyebrow="Products & Solutions" title={<>Find the right <span className="grad-text">solution</span></>} sub="Filter by category or industry. Each card discloses whether it is a MUBNEXA service, partner solution or integration." crumbs={[{ label: "Products" }]} />
      <section className="section"><div className="container"><ProductCatalogue /></div></section>
      <CtaBanner />
    </>
  );
}
