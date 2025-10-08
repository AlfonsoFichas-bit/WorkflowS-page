export interface Credentials {
  correo: string;
  contraseña: string;
}

export interface LoginSuccess {
  token: string;
}

export interface ApiError {
  error: string;
}

export const API_BASE_URL = Deno.env.get("API_BASE_URL") ?? "http://localhost:8080";
export const COOKIE_TOKEN_NAME = "token";
export const COOKIE_MAX_AGE = 60 * 60 * 24; // 1 día

export async function login(
  credentials: Credentials,
  baseUrl: string = API_BASE_URL,
): Promise<LoginSuccess> {
  const url = `${baseUrl}/login`;
  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await resp.json().catch(() => ({} as unknown));

  if (!resp.ok) {
    const err = (data as ApiError)?.error ?? resp.statusText;
    throw new Error(String(err));
  }

  if (!(data as LoginSuccess)?.token) {
    throw new Error("Respuesta inválida de la API de login");
  }

  return data as LoginSuccess;
}

export function buildAuthCookie(token: string): string {
  return [
    `${COOKIE_TOKEN_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    // No Secure para localhost; agrega "Secure" en despliegue HTTPS
    `Max-Age=${COOKIE_MAX_AGE}`,
  ].join("; ");
}

export function base64UrlDecode(input: string): string {
  let b64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4;
  if (pad === 2) b64 += "==";
  else if (pad === 3) b64 += "=";
  else if (pad !== 0) throw new Error("Invalid base64url string");
  const raw = atob(b64);
  return raw;
}

export function decodeJwtPayload(token: string): unknown | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const json = base64UrlDecode(parts[1]);
    return JSON.parse(json);
  } catch {
    return null;
  }
}
