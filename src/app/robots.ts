import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/private/", "/admin/"], // Prevendo futuras áreas administrativas
    },
    sitemap: "https://vemtambemturismo.com.br/sitemap.xml",
  };
}
