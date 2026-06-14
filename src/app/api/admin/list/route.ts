import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "../check/route";
import fs from "fs";
import path from "path";

// Helper for parsing raw markdown
function parseRawMarkdown(filePath: string) {
  const content = fs.readFileSync(filePath, "utf-8");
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
    const companyPath = path.join(process.cwd(), "src/content/company.json");
    const company = JSON.parse(fs.readFileSync(companyPath, "utf-8"));

    // 2. FAQs
    const faqsPath = path.join(process.cwd(), "src/content/faqs.json");
    const faqs = JSON.parse(fs.readFileSync(faqsPath, "utf-8"));

    // 3. Testimonials
    const testimonialsPath = path.join(process.cwd(), "src/content/testimonials.json");
    const testimonials = JSON.parse(fs.readFileSync(testimonialsPath, "utf-8"));

    // 4. Experiences (Passeios)
    const expDir = path.join(process.cwd(), "src/content/experiencias");
    const expFiles = fs.readdirSync(expDir).filter(f => f.endsWith(".json"));
    const experiences = expFiles.map(file => {
      return JSON.parse(fs.readFileSync(path.join(expDir, file), "utf-8"));
    });

    // 5. Blog
    const blogDir = path.join(process.cwd(), "src/content/blog");
    let blogPosts: any[] = [];
    if (fs.existsSync(blogDir)) {
      const blogFiles = fs.readdirSync(blogDir).filter(f => f.endsWith(".md"));
      blogPosts = blogFiles.map(file => {
        const parsed = parseRawMarkdown(path.join(blogDir, file));
        return {
          slug: file.replace(".md", ""),
          metadata: parsed.metadata,
          body: parsed.body
        };
      });
    }

    // 6. Guias (SEO Local)
    const guiasDir = path.join(process.cwd(), "src/content/guias");
    let guides: any[] = [];
    if (fs.existsSync(guiasDir)) {
      const guiasFiles = fs.readdirSync(guiasDir).filter(f => f.endsWith(".md"));
      guides = guiasFiles.map(file => {
        const parsed = parseRawMarkdown(path.join(guiasDir, file));
        return {
          slug: file.replace(".md", ""),
          metadata: parsed.metadata,
          body: parsed.body
        };
      });
    }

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
