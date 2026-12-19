"use client";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ui/Cards";
import { products } from "@/data/products";

export default function ProductCatalogue() {
  const cats = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const inds = ["All", ...Array.from(new Set(products.map((p) => p.industry)))];
  const [cat, setCat] = useState("All"); const [ind, setInd] = useState("All");
  const list = useMemo(() => products.filter((p) => (cat === "All" || p.category === cat) && (ind === "All" || p.industry === ind)), [cat, ind]);
  return (
    <>
      <div className="filters">
        <div><small>Category</small><div className="pills">{cats.map((c) => <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}</div></div>
        <div><small>Industry</small><div className="pills">{inds.map((c) => <button key={c} className={c === ind ? "on" : ""} onClick={() => setInd(c)}>{c}</button>)}</div></div>
      </div>
      <div className="grid g3" key={cat + ind}>{list.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
      {!list.length && <p className="muted center">No solutions match — <a href="/contact">tell us your requirement</a>.</p>}
    </>
  );
}
