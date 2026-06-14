import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "../check/route";
import { revalidatePath } from "next/cache";
import { verifyCsrf } from "@/lib/security";
import fs from "fs";
import path from "path";

async function deleteFileFromGithubOrDisk(relativePath: string) {
  const isDev = process.env.NODE_ENV === "development";
  const token = process.env.GITHUB_TOKEN;
  
  if (isDev || !token) {
    if (!isDev && !token) {
      throw new Error("O painel está rodando em produção (Vercel) mas a variável de ambiente GITHUB_TOKEN não foi configurada. Por favor, adicione esta variável com as permissões corretas nas configurações do projeto na Vercel.");
    }
    const fullPath = path.join(process.cwd(), relativePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
    return { success: true, mode: "local" };
  } else {
    const repo = "h2Biconha/VemTambem";
    const branch = "main";
    let sha: string | undefined = undefined;
    
    // We MUST fetch the file first to get the SHA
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
      } else {
        return { success: true, message: "Arquivo não encontrado no GitHub" };
      }
    } catch (e) {
      return { success: true, message: "Arquivo não encontrado no GitHub" };
    }

    if (!sha) {
      return { success: true, message: "Sem SHA encontrado, pulando deleção" };
    }

    const body = {
      message: `Admin Delete: ${relativePath}`,
      sha,
      branch,
    };

    const deleteRes = await fetch(
      `https://api.github.com/repos/${repo}/contents/${relativePath}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `token ${token}`,
          Accept: "application/vnd.github.v3+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    if (!deleteRes.ok) {
      const errText = await deleteRes.text();
      throw new Error(`Erro do GitHub API ao deletar: ${errText}`);
    }

    return { success: true, mode: "github" };
  }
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
    const { type, slug } = await request.json();

    if (!slug) {
      return NextResponse.json({ error: "Slug é obrigatório para exclusão" }, { status: 400 });
    }

    let relativePath = "";
    if (type === "experience") {
      relativePath = `src/content/experiencias/${slug}.json`;
    } else if (type === "blog") {
      relativePath = `src/content/blog/${slug}.md`;
    } else if (type === "guide") {
      relativePath = `src/content/guias/${slug}.md`;
    } else {
      return NextResponse.json({ error: "Tipo inválido para exclusão" }, { status: 400 });
    }

    const result = await deleteFileFromGithubOrDisk(relativePath);
    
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
