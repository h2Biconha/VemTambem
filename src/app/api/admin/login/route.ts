import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { createHash } from "crypto";
import { cookies } from "next/headers";

const CREDENTIALS_PATH = path.join(process.cwd(), "src/content/admin-credentials.json");

export function getSessionToken(username: string, passwordHash: string) {
  const salt = process.env.JWT_SECRET || "vemtambemsecret123";
  return createHash("sha256").update(`${username}:${passwordHash}:${salt}`).digest("hex");
}

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!fs.existsSync(CREDENTIALS_PATH)) {
      return NextResponse.json({ error: "Credenciais não encontradas no servidor." }, { status: 500 });
    }

    const creds = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf-8"));

    if (username === creds.username && password === creds.password) {
      const token = getSessionToken(username, creds.password);
      
      const cookieStore = await cookies();
      cookieStore.set("vt_session", `${username}|${token}`, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24, // 1 dia
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Usuário ou senha incorretos." }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
