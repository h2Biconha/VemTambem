import { MetadataRoute } from "next";
import { getExperiences, getBlogPosts, getGuides } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vemtambemturismo.com.br";

  // 1. Rotas estáticas básicas
  const staticRoutes = ["", "/quem-somos", "/experiencias", "/guias", "/blog", "/contato"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // 2. Rotas dinâmicas de Experiências (silo-pages) lidas do CMS
  const experiences = getExperiences();
  const experienceRoutes = experiences.map((route) => ({
    url: `${baseUrl}/experiencias/${route.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route.slug === "caca-ao-tesouro" ? 0.9 : 0.7,
  }));

  // 3. Rotas dinâmicas de Artigos do Blog lidas do CMS
  const posts = getBlogPosts();
  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  // 4. Rotas dinâmicas de Guias Locais lidas do CMS
  const guides = getGuides();
  const guideRoutes = guides.map((guide) => ({
    url: `${baseUrl}/guias/${guide.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...experienceRoutes, ...blogRoutes, ...guideRoutes];
}
