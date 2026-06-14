import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAdminFile } from "@/lib/admin";
import { verifyPassword, getSessionToken } from "@/lib/security";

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
    let storedPasswordHash = "";
    if (creds.username && creds.password) {
      if (username === creds.username) {
        storedPasswordHash = creds.password;
      }
    } else {
      storedPasswordHash = creds[username] || "";
    }

    // Check if credentials are valid using the verifyPassword PBKDF2 helper
    // If legacy plain-text password, support direct comparison as fallback
    let isValid = false;
    if (storedPasswordHash) {
      if (storedPasswordHash.includes("$")) {
        isValid = verifyPassword(password, storedPasswordHash);
      } else {
        // Fallback for legacy plain text passwords (not hashed yet)
        isValid = storedPasswordHash === password;
      }
    }

    if (isValid) {
      const token = getSessionToken(username, storedPasswordHash);
      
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

    // Throttling: introduce a 1.5-second artificial delay on failure to throttle brute-force attacks
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({ error: "Usuário ou senha incorretos." }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: "Erro interno do servidor." }, { status: 500 });
  }
}
