import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { cookies } from "next/headers";
import { getSessionToken } from "../login/route";

const CREDENTIALS_PATH = path.join(process.cwd(), "src/content/admin-credentials.json");

export async function isAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("vt_session");

    if (!sessionCookie || !sessionCookie.value) {
      return false;
    }

    const [username, token] = sessionCookie.value.split("|");

    if (!fs.existsSync(CREDENTIALS_PATH)) {
      return false;
    }

    const creds = JSON.parse(fs.readFileSync(CREDENTIALS_PATH, "utf-8"));

    if (username === creds.username) {
      const expectedToken = getSessionToken(username, creds.password);
      if (token === expectedToken) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  const auth = await isAuthenticated();
  if (auth) {
    // Retorna o usuário logado para exibição
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("vt_session");
    const username = sessionCookie?.value.split("|")[0] || "admin";
    return NextResponse.json({ authenticated: true, username });
  }
  return NextResponse.json({ authenticated: false });
}
