import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { cookies } from "next/headers";
import { getAdminFile } from "@/lib/admin";

export function getSessionToken(username: string, passwordHash: string) {
  const salt = process.env.JWT_SECRET || "vemtambemsecret123";
  return createHash("sha256").update(`${username}:${passwordHash}:${salt}`).digest("hex");
}

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    let credsContent = "";
    try {
      credsContent = await getAdminFile("src/content/admin-credentials.json");
    } catch {
      return NextResponse.json({ error: "Credenciais não encontradas no servidor." }, { status: 500 });
    }

    const creds = JSON.parse(credsContent);

    // Support both single user object (legacy) and multi-user dictionary
    let isValid = false;
    let storedPassword = "";

    if (creds.username && creds.password) {
      isValid = username === creds.username && password === creds.password;
      storedPassword = creds.password;
    } else {
      storedPassword = creds[username] || "";
      isValid = !!storedPassword && storedPassword === password;
    }

    if (isValid) {
      const token = getSessionToken(username, storedPassword);
      
      const hostname = request.nextUrl.hostname;
      const isLocalIp = hostname.startsWith("192.168.") || hostname.startsWith("10.") || hostname === "localhost" || hostname === "127.0.0.1";

      const cookieStore = await cookies();
      cookieStore.set("vt_session", `${username}|${token}`, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production" && !isLocalIp,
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
