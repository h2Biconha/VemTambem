import fs from "fs";
import path from "path";

// Tipo de Roteiro
export interface Experience {
  title: string;
  slug: string;
  duration: string;
  difficulty?: string;
  category: 'historico' | 'ecoturismo' | 'familiar' | 'religioso' | 'customizado';
  shortDescription: string;
  description: string;
  included: string[];
  image: string;
  faqCategory: string;
  price?: string;
  gallery?: string[];
}

// Tipo de Post/Guia
export interface MarkdownItem {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  relatedRouteSlug: string;
  keywords: string[];
  contentHtml: string;
}

// Funções de auxílio para parser de Markdown Front-Matter simples e seguro (Zero Dependências)
function parseMarkdown(fileContent: string): { data: Record<string, string>; contentHtml: string } {
  const parts = fileContent.split("---");
  if (parts.length < 3) {
    return { data: {}, contentHtml: convertMarkdownToHtml(fileContent) };
  }
  
  const yamlSection = parts[1];
  const markdownSection = parts.slice(2).join("---");
  
  const data: Record<string, string> = {};
  yamlSection.split("\n").forEach((line) => {
    const colonIdx = line.indexOf(":");
    if (colonIdx > -1) {
      const key = line.slice(0, colonIdx).trim();
      const val = line.slice(colonIdx + 1).trim();
      if (key) {
        data[key] = val;
      }
    }
  });

  return {
    data,
    contentHtml: convertMarkdownToHtml(markdownSection)
  };
}

// Conversor simples de Markdown para HTML (Suporta h3, p, listas ul/ol, strong, em e links)
function convertMarkdownToHtml(md: string): string {
  let html = md.trim();

  // Escapa quebras de linha múltiplas em parágrafos
  // Substitui títulos ### texto por <h3>texto</h3>
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  
  // Substitui strong **texto** por <strong>texto</strong>
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Substitui em *texto* por <em>texto</em>
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  
  // Processa listas não ordenadas (* item)
  // Divide o texto por linhas
  const lines = html.split("\n");
  let inList = false;
  let inOrderedList = false;
  const processedLines = lines.map((line) => {
    const trimmed = line.trim();
    
    // Lista não ordenada
    if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
      let content = trimmed.slice(2);
      let prefix = "";
      if (!inList) {
        inList = true;
        prefix = "<ul>";
      }
      return `${prefix}<li>${content}</li>`;
    } else if (inList && !trimmed.startsWith("* ") && !trimmed.startsWith("- ")) {
      inList = false;
      return "</ul>" + (trimmed ? `<p>${trimmed}</p>` : "");
    }
    
    // Lista ordenada (1. item)
    if (/^\d+\.\s(.*)/.test(trimmed)) {
      const match = trimmed.match(/^\d+\.\s(.*)/);
      const content = match ? match[1] : trimmed;
      let prefix = "";
      if (!inOrderedList) {
        inOrderedList = true;
        prefix = "<ol>";
      }
      return `${prefix}<li>${content}</li>`;
    } else if (inOrderedList && !/^\d+\.\s(.*)/.test(trimmed)) {
      inOrderedList = false;
      return "</ol>" + (trimmed ? `<p>${trimmed}</p>` : "");
    }

    // Parágrafos comuns (não vazios, e que não são tags HTML h3 ou li)
    if (trimmed && !trimmed.startsWith("<h") && !trimmed.startsWith("<ul") && !trimmed.startsWith("<ol") && !trimmed.startsWith("</")) {
      return `<p>${trimmed}</p>`;
    }
    
    return line;
  });

  // Fecha qualquer lista aberta
  if (inList) processedLines.push("</ul>");
  if (inOrderedList) processedLines.push("</ol>");

  return processedLines.join("\n");
}

// 1. Carregar Config da Empresa
export function getCompanyConfig() {
  const filePath = path.join(process.cwd(), "src/content/company.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(fileContent);
}

// 2. Carregar central de FAQs
export function getCentralFaqs(category?: string) {
  const filePath = path.join(process.cwd(), "src/content/faqs.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const faqs = JSON.parse(fileContent) as { id: string; category: string; question: string; answer: string }[];
  
  if (category) {
    return faqs.filter(f => f.category === category || f.category === "geral");
  }
  return faqs;
}

// 3. Carregar Depoimentos
export function getTestimonials() {
  const filePath = path.join(process.cwd(), "src/content/testimonials.json");
  const fileContent = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(fileContent) as { name: string; type: string; rating: number; comment: string; date: string; avatarLetter: string }[];
}

// 4. Carregar Experiências
export function getExperiences(): Experience[] {
  const dirPath = path.join(process.cwd(), "src/content/experiencias");
  const files = fs.readdirSync(dirPath);
  
  return files
    .filter(file => file.endsWith(".json"))
    .map(file => {
      const fileContent = fs.readFileSync(path.join(dirPath, file), "utf-8");
      return JSON.parse(fileContent) as Experience;
    });
}

export function getExperienceBySlug(slug: string): Experience | null {
  try {
    const filePath = path.join(process.cwd(), `src/content/experiencias/${slug}.json`);
    if (!fs.existsSync(filePath)) return null;
    const fileContent = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(fileContent) as Experience;
  } catch {
    return null;
  }
}

// 5. Carregar Artigos do Blog
export function getBlogPosts(): MarkdownItem[] {
  const dirPath = path.join(process.cwd(), "src/content/blog");
  if (!fs.existsSync(dirPath)) return [];
  const files = fs.readdirSync(dirPath);
  
  return files
    .filter(file => file.endsWith(".md"))
    .map(file => {
      const fileContent = fs.readFileSync(path.join(dirPath, file), "utf-8");
      const { data, contentHtml } = parseMarkdown(fileContent);
      return {
        title: data.title || "",
        slug: data.slug || file.replace(".md", ""),
        excerpt: data.excerpt || "",
        date: data.date || "",
        readTime: data.readTime || "",
        category: data.category || "geral",
        image: data.image || "",
        relatedRouteSlug: data.relatedRouteSlug || "",
        keywords: data.keywords ? data.keywords.split(",").map(k => k.trim()) : [],
        contentHtml
      } as MarkdownItem;
    });
}

export function getBlogPostBySlug(slug: string): MarkdownItem | null {
  try {
    const filePath = path.join(process.cwd(), `src/content/blog/${slug}.md`);
    if (!fs.existsSync(filePath)) return null;
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, contentHtml } = parseMarkdown(fileContent);
    return {
      title: data.title || "",
      slug: data.slug || slug,
      excerpt: data.excerpt || "",
      date: data.date || "",
      readTime: data.readTime || "",
      category: data.category || "geral",
      image: data.image || "",
      relatedRouteSlug: data.relatedRouteSlug || "",
      keywords: data.keywords ? data.keywords.split(",").map(k => k.trim()) : [],
      contentHtml
    } as MarkdownItem;
  } catch {
    return null;
  }
}

// 6. Carregar Guias Locais (SEO)
export function getGuides(): MarkdownItem[] {
  const dirPath = path.join(process.cwd(), "src/content/guias");
  if (!fs.existsSync(dirPath)) return [];
  const files = fs.readdirSync(dirPath);
  
  return files
    .filter(file => file.endsWith(".md"))
    .map(file => {
      const fileContent = fs.readFileSync(path.join(dirPath, file), "utf-8");
      const { data, contentHtml } = parseMarkdown(fileContent);
      return {
        title: data.title || "",
        slug: data.slug || file.replace(".md", ""),
        excerpt: data.excerpt || "",
        date: data.date || "",
        readTime: data.readTime || "",
        category: data.category || "guias",
        image: data.image || "",
        relatedRouteSlug: data.relatedRouteSlug || "",
        keywords: data.keywords ? data.keywords.split(",").map(k => k.trim()) : [],
        contentHtml
      } as MarkdownItem;
    });
}

export function getGuideBySlug(slug: string): MarkdownItem | null {
  try {
    const filePath = path.join(process.cwd(), `src/content/guias/${slug}.md`);
    if (!fs.existsSync(filePath)) return null;
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, contentHtml } = parseMarkdown(fileContent);
    return {
      title: data.title || "",
      slug: data.slug || slug,
      excerpt: data.excerpt || "",
      date: data.date || "",
      readTime: data.readTime || "",
      category: data.category || "guias",
      image: data.image || "",
      relatedRouteSlug: data.relatedRouteSlug || "",
      keywords: data.keywords ? data.keywords.split(",").map(k => k.trim()) : [],
      contentHtml
    } as MarkdownItem;
  } catch {
    return null;
  }
}
