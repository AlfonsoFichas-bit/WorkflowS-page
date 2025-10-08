import { define } from "../utils.ts";
import { decodeJwtPayload } from "../lib/auth.ts";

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

export default define.middleware((ctx) => {
  const { pathname, search } = new URL(ctx.req.url);
  // Protege el dashboard
  if (pathname.startsWith("/dashboard")) {
    const cookies = parseCookies(ctx.req.headers.get("cookie"));
    const token = cookies["token"];
    const claims = token ? decodeJwtPayload(token) : null;
    if (!token || !claims) {
      const next = encodeURIComponent(pathname + search);
      return new Response(null, { status: 303, headers: { Location: `/login?next=${next}` } });
    }
  }
  return ctx.next();
});
