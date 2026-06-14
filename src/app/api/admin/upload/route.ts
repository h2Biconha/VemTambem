import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "../check/route";
import { verifyCsrf } from "@/lib/security";
import fs from "fs";
import path from "path";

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
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "Nenhum arquivo enviado" }, { status: 400 });
    }

    // 1. File Size Validation (Max 5MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "Arquivo muito grande. Limite máximo de 5MB." }, { status: 400 });
    }

    // 2. MIME Type Validation
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Tipo de arquivo inválido. Apenas imagens são permitidas." }, { status: 400 });
    }

    // 3. File Extension Validation
    const allowedExtensions = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".jfif", ".svg"];
    const ext = path.extname(file.name).toLowerCase();
    if (!allowedExtensions.includes(ext)) {
      return NextResponse.json({ error: "Extensão de imagem não permitida." }, { status: 400 });
    }

    // 4. File Name Sanitization (Path Traversal Protection)
    const cleanBaseName = path.basename(file.name).replace(/[^a-zA-Z0-9.-]/g, "_").toLowerCase();
    const uniqueFileName = `${Date.now()}_${cleanBaseName}`;
    const relativePath = `public/images/${uniqueFileName}`;

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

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
      fs.writeFileSync(fullPath, buffer);
      return NextResponse.json({ 
        success: true, 
        url: `/images/${uniqueFileName}`,
        mode: "local"
      });
    } else {
      const repo = "h2Biconha/VemTambem";
      const branch = "main";

      const body = {
        message: `Admin Upload Photo: ${uniqueFileName}`,
        content: buffer.toString("base64"),
        branch,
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
        throw new Error(`Erro do GitHub API ao subir imagem: ${errText}`);
      }

      return NextResponse.json({ 
        success: true, 
        url: `/images/${uniqueFileName}`,
        mode: "github"
      });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
