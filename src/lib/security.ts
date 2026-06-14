import { pbkdf2Sync, randomBytes, createHmac } from "crypto";

// Strong cryptography configuration
const ITERATIONS = 10000;
const KEY_LEN = 64;
const DIGEST = "sha512";
const JWT_SECRET = process.env.JWT_SECRET || "vemtambemsecret123_dynamic_fallback_secret_392019";

/**
 * Generates a secure PBKDF2 hash for a password
 */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = pbkdf2Sync(password, salt, ITERATIONS, KEY_LEN, DIGEST).toString("hex");
  return `${hash}$${salt}`;
}

/**
 * Verifies a password against a stored PBKDF2 hash
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  try {
    const [hash, salt] = storedHash.split("$");
    if (!hash || !salt) return false;
    const verifyHash = pbkdf2Sync(password, salt, ITERATIONS, KEY_LEN, DIGEST).toString("hex");
    return hash === verifyHash;
  } catch {
    return false;
  }
}

/**
 * Signs a username and password hash into a secure session token using HMAC-SHA256
 */
export function getSessionToken(username: string, passwordHash: string): string {
  return createHmac("sha256", JWT_SECRET)
    .update(`${username}:${passwordHash}`)
    .digest("hex");
}

/**
 * Protects mutation APIs from Cross-Site Request Forgery (CSRF)
 * by verifying the request Origin/Referer headers against the host.
 */
export function verifyCsrf(request: Request): boolean {
  try {
    const origin = request.headers.get("origin");
    const referer = request.headers.get("referer");
    const host = request.headers.get("host"); // e.g., localhost:3000 or vemtambem.com.br

    if (!host) return false;

    // Validate Origin if present
    if (origin) {
      const originUrl = new URL(origin);
      if (originUrl.host !== host) {
        console.warn(`CSRF Blocked: Origin host mismatch. Host: ${host}, Origin: ${originUrl.host}`);
        return false;
      }
    }

    // Validate Referer if present
    if (referer) {
      const refererUrl = new URL(referer);
      if (refererUrl.host !== host) {
        console.warn(`CSRF Blocked: Referer host mismatch. Host: ${host}, Referer: ${refererUrl.host}`);
        return false;
      }
    }

    // A state-changing browser request should have at least an Origin or Referer
    return !!(origin || referer);
  } catch {
    return false;
  }
}
