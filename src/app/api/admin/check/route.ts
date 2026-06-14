import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAdminFile } from "@/lib/admin";
import { getSessionToken } from "@/lib/security";

export async function isAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("vt_session");

    if (!sessionCookie || !sessionCookie.value) {
      return false;
    }

    const [username, token] = sessionCookie.value.split("|");

    const credsContent = await getAdminFile("src/content/admin-credentials.json");
    const creds = JSON.parse(credsContent);

    // Support both single user object (legacy) and multi-user dictionary
    let expectedPassword = "";

    if (creds.username && creds.password) {
      if (username === creds.username) {
        expectedPassword = creds.password;
      }
    } else {
      expectedPassword = creds[username] || "";
    }

    if (expectedPassword) {
      const expectedToken = getSessionToken(username, expectedPassword);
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
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("vt_session");
    const username = sessionCookie?.value.split("|")[0] || "admin";
    return NextResponse.json({ authenticated: true, username });
  }
  return NextResponse.json({ authenticated: false });
}
