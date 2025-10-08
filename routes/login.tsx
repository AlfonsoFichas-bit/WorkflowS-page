import { Head } from "fresh/runtime";
import { define } from "../utils.ts";
import { login as apiLogin, buildAuthCookie, API_BASE_URL } from "../lib/auth.ts";

type LoginData = {
  error?: string;
  correo?: string;
};

// API_BASE_URL proviene de lib/auth.ts

export const handler = define.handlers({
    async POST(ctx) {
    try {
      const form = await ctx.req.formData();
      const url = new URL(ctx.req.url);
      const correo = String(form.get("correo") || "");
      const contraseña = String(form.get("contraseña") || "");
      const next = String(form.get("next") || url.searchParams.get("next") || "/dashboard");

      if (!correo || !contraseña) {
        const headers = new Headers({
          "Location": `/login?error=${encodeURIComponent("Faltan campos requeridos")}&correo=${encodeURIComponent(correo)}`,
        });
        return new Response(null, { status: 303, headers });
      }

      let token: string;
      try {
        const res = await apiLogin({ correo, contraseña }, API_BASE_URL);
        token = res.token;
      } catch (e) {
        const message = e instanceof Error ? e.message : "Error de autenticación";
        const headers = new Headers({
          "Location": `/login?error=${encodeURIComponent(message)}&correo=${encodeURIComponent(correo)}`,
        });
        return new Response(null, { status: 303, headers });
      }

      const headers = new Headers({
        "Location": next,
        "Set-Cookie": buildAuthCookie(token),
      });

      return new Response(null, { status: 303, headers });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error inesperado";
      {
        const headers = new Headers({
          "Location": `/login?error=${encodeURIComponent(message)}`,
        });
        return new Response(null, { status: 303, headers });
      }
    }
  },
});

export default define.page(function LoginPage(ctx) {
  const url = new URL(ctx.req.url);
  const error = url.searchParams.get("error") ?? undefined;
  const correo = url.searchParams.get("correo") ?? undefined;
  const next = url.searchParams.get("next") ?? "/dashboard";
  return (
    <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Head>
        <title>Login</title>
      </Head>
      <div class="w-full max-w-md bg-white shadow-lg rounded-lg p-6">
        <h1 class="text-2xl font-semibold mb-4 text-gray-800">Iniciar sesión</h1>
        {error && (
          <div class="mb-4 rounded border border-red-300 bg-red-50 text-red-700 px-3 py-2 text-sm">
            {error}
          </div>
        )}
        <form method="POST" class="space-y-4">
          <input type="hidden" name="next" value={next} />
          <div>
            <label for="correo" class="block text-sm font-medium text-gray-700">Correo</label>
            <input
              id="correo"
              name="correo"
              type="email"
              value={correo ?? ""}
              class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              placeholder="tu_correo@example.com"
              required
            />
          </div>
          <div>
            <label for="contraseña" class="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              id="contraseña"
              name="contraseña"
              type="password"
              class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition-colors"
          >
            Entrar
          </button>
        </form>
        <p class="mt-4 text-xs text-gray-500">
          Esta página envía tus credenciales a {API_BASE_URL}/login y guarda el token en una cookie HttpOnly.
        </p>
      </div>
    </div>
  );
});
