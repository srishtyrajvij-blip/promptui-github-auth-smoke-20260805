import "server-only";

const encoder = new TextEncoder();

async function digest(value: string) {
  const hash = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function createAdminSession(code: string) {
  const accessCode = process.env.ADMIN_ACCESS_CODE;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;
  if (!accessCode || !sessionSecret || code !== accessCode) return null;
  return digest(`${accessCode}:${sessionSecret}:mkair-admin`);
}

export async function expectedAdminSession() {
  const accessCode = process.env.ADMIN_ACCESS_CODE;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;
  if (!accessCode || !sessionSecret) return null;
  return digest(`${accessCode}:${sessionSecret}:mkair-admin`);
}
