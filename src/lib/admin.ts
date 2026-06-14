import fs from "fs";
import path from "path";

// Repository settings
const GITHUB_REPO = "h2Biconha/VemTambem";
const GITHUB_BRANCH = "main";

export async function getAdminFile(relativePath: string): Promise<string> {
  const isDev = process.env.NODE_ENV === "development";
  const token = process.env.GITHUB_TOKEN;

  if (isDev || !token) {
    const filePath = path.join(process.cwd(), relativePath);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Arquivo não encontrado localmente: ${relativePath}`);
    }
    return fs.readFileSync(filePath, "utf-8");
  } else {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${relativePath}?ref=${GITHUB_BRANCH}`,
        {
          headers: {
            Authorization: `token ${token}`,
            Accept: "application/vnd.github.v3+json",
          },
          cache: "no-store",
        }
      );
      if (!res.ok) {
        throw new Error(`GitHub API error reading ${relativePath}: ${res.statusText} (${res.status})`);
      }
      const data = await res.json();
      return Buffer.from(data.content, "base64").toString("utf-8");
    } catch (err) {
      console.error(`Falha ao ler do GitHub para ${relativePath}, tentando fallback local:`, err);
      // Fallback para arquivo local se a API do GitHub falhar (rate limit ou indisponibilidade)
      const filePath = path.join(process.cwd(), relativePath);
      if (fs.existsSync(filePath)) {
        return fs.readFileSync(filePath, "utf-8");
      }
      throw err;
    }
  }
}

export async function getAdminDirectory(relativeDirPath: string): Promise<{ name: string; relativePath: string }[]> {
  const isDev = process.env.NODE_ENV === "development";
  const token = process.env.GITHUB_TOKEN;

  if (isDev || !token) {
    const dirPath = path.join(process.cwd(), relativeDirPath);
    if (!fs.existsSync(dirPath)) return [];
    return fs.readdirSync(dirPath).map(file => ({
      name: file,
      relativePath: `${relativeDirPath}/${file}`
    }));
  } else {
    try {
      const res = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/contents/${relativeDirPath}?ref=${GITHUB_BRANCH}`,
        {
          headers: {
            Authorization: `token ${token}`,
            Accept: "application/vnd.github.v3+json",
          },
          cache: "no-store",
        }
      );
      if (!res.ok) {
        if (res.status === 404) return [];
        throw new Error(`GitHub API error listing ${relativeDirPath}: ${res.statusText} (${res.status})`);
      }
      const data = await res.json();
      if (!Array.isArray(data)) return [];
      return data
        .filter((item: any) => item.type === "file")
        .map((item: any) => ({
          name: item.name,
          relativePath: item.path
        }));
    } catch (err) {
      console.error(`Falha ao listar diretório ${relativeDirPath} do GitHub, tentando fallback local:`, err);
      // Fallback local se o GitHub falhar
      const dirPath = path.join(process.cwd(), relativeDirPath);
      if (fs.existsSync(dirPath)) {
        return fs.readdirSync(dirPath).map(file => ({
          name: file,
          relativePath: `${relativeDirPath}/${file}`
        }));
      }
      throw err;
    }
  }
}
