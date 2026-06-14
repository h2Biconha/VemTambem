import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "../check/route";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { getAdminFile } from "@/lib/admin";
import { hashPassword, verifyCsrf } from "@/lib/security";
import fs from "fs";
import path from "path";

async function saveFileToGithubOrDisk(relativePath: string, content: string) {
  const isDev = process.env.NODE_ENV === "development";
  const token = process.env.GITHUB_TOKEN;
  
  if (isDev || !token) {
    if (!isDev && !token) {
      throw new Error("O painel está rodando em produção (Vercel) mas a variável de ambiente GITHUB_TOKEN não foi configurada. Por favor, adicione esta variável com as permissões corretas nas configurações do projeto na Vercel.");
    }
    const fullPath = path.join(process.cwd(), relativePath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(fullPath, content, "utf-8");
    return { success: true, mode: "local" };
  } else {
    const repo = "h2Biconha/VemTambem";
    const branch = "main";
    let sha: string | undefined = undefined;
    
    try {
      const getFileRes = await fetch(
        `https://api.github.com/repos/${repo}/contents/${relativePath}?ref=${branch}`,
        {
          headers: {
            Authorization: `token ${token}`,
            Accept: "application/vnd.github.v3+json",
          },
          cache: "no-store",
        }
      );
      if (getFileRes.ok) {
        const fileData = await getFileRes.json();
        sha = fileData.sha;
      }
    } catch (e) {
      // Ignora, arquivo novo
    }

    const body = {
      message: `Admin Update: ${relativePath}`,
      content: Buffer.from(content, "utf-8").toString("base64"),
      branch,
      sha,
    };

    const putRes = await fetch(
      `https://api.github.com/repos/${repo}/contents/${relativePath}`,
      {
        method: "PUT",
        headers: {
          Authorization: `token ${token}`,
          Accept: "application/vnd.github.v3+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    if (!putRes.ok) {
      const errText = await putRes.text();
      throw new Error(`Erro do GitHub API: ${errText}`);
    }

    return { success: true, mode: "github" };
  }
}

function buildMarkdownString(metadata: Record<string, string>, body: string) {
  let header = "---\n";
  for (const [key, val] of Object.entries(metadata)) {
    // Evita aspas duplicadas escapando
    const escaped = String(val).replace(/"/g, '\\"');
    header += `${key}: "${escaped}"\n`;
  }
  header += "---\n";
  return header + body;
}

export async function POST(request: NextRequest) {
  // CSRF Protection
  if (!verifyCsrf(request)) {
    return NextResponse.json({ error: "Requisição rejeitada por suspeita de CSRF." }, { status: 403 });
  }

  const auth = await isAuthenticated();
  if (!auth) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  try {
    const { type, slug, content } = await request.json();

    let relativePath = "";
    let fileContent = "";

    if (type === "company") {
      relativePath = "src/content/company.json";
      fileContent = JSON.stringify(content, null, 2);
    } else if (type === "faqs") {
      relativePath = "src/content/faqs.json";
      fileContent = JSON.stringify(content, null, 2);
    } else if (type === "testimonials") {
      relativePath = "src/content/testimonials.json";
      fileContent = JSON.stringify(content, null, 2);
    } else if (type === "experience") {
      if (!slug) throw new Error("Slug é obrigatório para passeios");
      relativePath = `src/content/experiencias/${slug}.json`;
      fileContent = JSON.stringify(content, null, 2);
    } else if (type === "blog") {
      if (!slug) throw new Error("Slug é obrigatório para artigos do blog");
      relativePath = `src/content/blog/${slug}.md`;
      fileContent = buildMarkdownString(content.metadata, content.body);
    } else if (type === "guide") {
      if (!slug) throw new Error("Slug é obrigatório para guias");
      relativePath = `src/content/guias/${slug}.md`;
      fileContent = buildMarkdownString(content.metadata, content.body);
    } else if (type === "credentials") {
      relativePath = "src/content/admin-credentials.json";
      // Read existing credentials first to keep other users
      let currentCreds: Record<string, string> = {};
      try {
        const existingContent = await getAdminFile(relativePath);
        const parsed = JSON.parse(existingContent);
        if (parsed.username && parsed.password) {
          // If legacy format, convert to dictionary
          currentCreds[parsed.username] = parsed.password;
        } else {
          currentCreds = parsed;
        }
      } catch {
        // Ignore if file doesn't exist yet
      }

      // Get the authenticated user's current username from the session cookie
      const cookieStore = await cookies();
      const sessionCookie = cookieStore.get("vt_session");
      const currentLoggedInUser = sessionCookie?.value.split("|")[0] || "vemtambemadmin";

      // If the username changed, delete the old credentials key
      if (currentLoggedInUser !== content.username) {
        delete currentCreds[currentLoggedInUser];
      }

      // Update/add credentials (safely hashed with PBKDF2)
      currentCreds[content.username] = hashPassword(content.password);
      fileContent = JSON.stringify(currentCreds, null, 2);
    } else {
      return NextResponse.json({ error: "Tipo de conteúdo desconhecido." }, { status: 400 });
    }

    const result = await saveFileToGithubOrDisk(relativePath, fileContent);
    
    // Purge static cache to ensure updates are served on the next visit
    try {
      revalidatePath("/", "layout");
    } catch (e) {
      console.error("Revalidation error:", e);
    }

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
