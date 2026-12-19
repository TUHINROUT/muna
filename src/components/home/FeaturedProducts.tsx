import SectionHead from "@/components/ui/SectionHead";
import { ProductCard } from "@/components/ui/Cards";
import { products } from "@/data/products";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FeaturedProducts() {
  return (
    <section className="section alt">
      <div className="container">
        <div className="head-row">
          <SectionHead eyebrow="Featured Solutions" title="Products & platforms we deliver" sub="Each card clearly shows whether it is a MUBNEXA service, partner solution or integration." />
          <Link href="/products" className="link-arrow big reveal">Browse Catalogue <ArrowRight size={18} /></Link>
        </div>
        <div className="grid g4">{products.slice(0, 4).map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
      </div>
    </section>
  );
}
