import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { industries } from "@/data/industries";
import { posts } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = ["", "/about", "/services", "/solutions", "/industries", "/products", "/portfolio", "/insights", "/contact", "/portals", "/privacy-policy", "/terms"];
  const dyn = [
    ...services.map((s) => `/services/${s.slug}`),
    ...solutions.map((s) => `/solutions/${s.slug}`),
    ...industries.map((s) => `/industries/${s.slug}`),
    ...posts.map((s) => `/insights/${s.slug}`),
  ];
  return [...base, ...dyn].map((p) => ({ url: site.url + p, lastModified: new Date(), changeFrequency: "weekly", priority: p === "" ? 1 : 0.7 }));
}
