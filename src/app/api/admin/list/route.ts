import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "../check/route";
import { getAdminFile, getAdminDirectory } from "@/lib/admin";

// Helper for parsing raw markdown content string
function parseRawMarkdownContent(content: string) {
  const parts = content.split("---");
  let metadata: Record<string, any> = {};
  let body = content;
  
  if (parts.length >= 3) {
    const yamlSection = parts[1];
    body = parts.slice(2).join("---").trim();
    
    yamlSection.split("\n").forEach((line) => {
      const colonIdx = line.indexOf(":");
      if (colonIdx > -1) {
        const key = line.slice(0, colonIdx).trim();
        const val = line.slice(colonIdx + 1).trim();
        let cleanVal = val;
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          cleanVal = val.slice(1, -1);
        }
        if (key) {
          metadata[key] = cleanVal;
        }
      }
    });
  }
  
  return {
    metadata,
    body
  };
}

export async function GET(request: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  try {
    // 1. Company config
    const companyContent = await getAdminFile("src/content/company.json");
    const company = JSON.parse(companyContent);

    // 2. FAQs
    const faqsContent = await getAdminFile("src/content/faqs.json");
    const faqs = JSON.parse(faqsContent);

    // 3. Testimonials
    const testimonialsContent = await getAdminFile("src/content/testimonials.json");
    const testimonials = JSON.parse(testimonialsContent);

    // 4. Experiences (Passeios)
    const expFiles = await getAdminDirectory("src/content/experiencias");
    const experiences = await Promise.all(
      expFiles
        .filter(f => f.name.endsWith(".json"))
        .map(async (file) => {
          const content = await getAdminFile(file.relativePath);
          return JSON.parse(content);
        })
    );

    // 5. Blog
    let blogPosts: any[] = [];
    const blogFiles = await getAdminDirectory("src/content/blog");
    blogPosts = await Promise.all(
      blogFiles
        .filter(f => f.name.endsWith(".md"))
        .map(async (file) => {
          const content = await getAdminFile(file.relativePath);
          const parsed = parseRawMarkdownContent(content);
          return {
            slug: file.name.replace(".md", ""),
            metadata: parsed.metadata,
            body: parsed.body
          };
        })
    );

    // 6. Guias (SEO Local)
    let guides: any[] = [];
    const guiasFiles = await getAdminDirectory("src/content/guias");
    guides = await Promise.all(
      guiasFiles
        .filter(f => f.name.endsWith(".md"))
        .map(async (file) => {
          const content = await getAdminFile(file.relativePath);
          const parsed = parseRawMarkdownContent(content);
          return {
            slug: file.name.replace(".md", ""),
            metadata: parsed.metadata,
            body: parsed.body
          };
        })
    );

    return NextResponse.json({
      company,
      faqs,
      testimonials,
      experiences,
      blogPosts,
      guides
    });
  } catch (error: any) {
    return NextResponse.json({ error: "Erro ao ler dados: " + error.message }, { status: 500 });
  }
}
