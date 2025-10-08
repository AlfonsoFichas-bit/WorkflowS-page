import { define } from "../../utils.ts";

function parseCookies(header: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  const parts = header.split(/;\s*/);
  for (const p of parts) {
    const eq = p.indexOf("=");
    if (eq === -1) continue;
    const k = decodeURIComponent(p.slice(0, eq).trim());
    const v = decodeURIComponent(p.slice(eq + 1).trim());
    if (!(k in out)) out[k] = v;
  }
  return out;
}

function base64UrlDecode(input: string): string {
  let b64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4;
  if (pad === 2) b64 += "==";
  else if (pad === 3) b64 += "=";
  else if (pad !== 0) throw new Error("Invalid base64url string");
  const raw = atob(b64);
  return raw;
}

function decodeJwtPayload(token: string): unknown | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const json = base64UrlDecode(parts[1]);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export const handler = define.handlers({
  GET(ctx) {
    const cookies = parseCookies(ctx.req.headers.get("cookie"));
    const token = cookies["token"];

    if (!token) {
      return Response.json({ authenticated: false });
    }

    const payload = decodeJwtPayload(token);
    if (!payload) {
      return Response.json({
        authenticated: true,
        tokenFormat: "invalid",
        tokenPreview: token.slice(0, 12) + "...",
      });
    }

    return Response.json({
      authenticated: true,
      claims: payload,
      tokenPreview: token.slice(0, 12) + "...",
    });
  },
});
