import type { MetadataRoute } from "next";
import { team } from "@/data/team";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { allAreas } from "@/data/areas";
import { aggiornataIl } from "@/data/aggiornamenti";

const BASE_URL = "https://www.montecchiaperformancecenter.it";

export default function sitemap(): MetadataRoute.Sitemap {
  // Pagine statiche principali
  const staticPages: MetadataRoute.Sitemap = [
    {
      // Senza slash finale: Next normalizza il canonical della home a
      // questa forma, e sitemap e canonical devono indicare la stessa
      // URL o Google le considera due pagine.
      url: BASE_URL,
      lastModified: aggiornataIl("/"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    // Le quattro aree: lette da data/areas.ts, così una rinomina non
    // lascia indietro la sitemap.
    ...allAreas.map((a) => ({
      url: `${BASE_URL}${a.href}`,
      lastModified: aggiornataIl(a.href),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${BASE_URL}/servizi`,
      lastModified: aggiornataIl("/servizi"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/team`,
      lastModified: aggiornataIl("/team"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: aggiornataIl("/blog"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/chi-siamo`,
      lastModified: aggiornataIl("/chi-siamo"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/contatti`,
      lastModified: aggiornataIl("/contatti"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: aggiornataIl("/privacy-policy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/cookie-policy`,
      lastModified: aggiornataIl("/cookie-policy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Pagine team individuali
  const teamPages: MetadataRoute.Sitemap = team.map((m) => ({
    url: `${BASE_URL}/team/${m.slug}`,
    lastModified: aggiornataIl(`/team/${m.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Pagine servizi individuali
  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/servizi/${s.slug}`,
    lastModified: aggiornataIl(`/servizi/${s.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Articoli blog
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...teamPages, ...servicePages, ...blogPages];
}
