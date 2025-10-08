import { define } from "../utils.ts";

export const handler = define.handlers({
  GET() {
    const headers = new Headers({
      "Location": "/login",
      "Set-Cookie": [
        `token=`,
        "Path=/",
        "HttpOnly",
        "SameSite=Lax",
        "Max-Age=0",
      ].join("; "),
    });
    return new Response(null, { status: 303, headers });
  }
});

export default define.page(function Logout() {
  return null;
});
