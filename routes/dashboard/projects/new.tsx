import { Head } from "fresh/runtime";
import { define } from "../../../utils.ts";
import { decodeJwtPayload, COOKIE_TOKEN_NAME } from "../../../lib/auth.ts";
import { createProject, type CreateProjectRequest } from "../../../lib/projects.ts";
import AppLayout from "../../../islands/AppLayout.tsx";
import type { NavItem, BreadcrumbItem } from "../../../islands/AppLayout.tsx";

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

export const handler = define.handlers({
  GET(ctx) {
    const cookies = parseCookies(ctx.req.headers.get("cookie"));
    const token = cookies[COOKIE_TOKEN_NAME];
    if (!token) {
      return new Response(null, { status: 302, headers: { Location: "/login" } });
    }

    const claims = decodeJwtPayload(token) as Record<string, unknown> | null ?? {};
    const name = String(claims?.nam ?? claims?.name ?? "Usuario");
    const role = String(claims?.rol ?? claims?.role ?? "user");
    const user = {
      name,
      email: String(claims?.email ?? "user@example.com"),
      role,
      formattedRole: role.charAt(0).toUpperCase() + role.slice(1),
    };

    return ctx.render({ user });
  },

  async POST(ctx) {
    const cookies = parseCookies(ctx.req.headers.get("cookie"));
    const token = cookies[COOKIE_TOKEN_NAME];
    if (!token) {
      return new Response(null, { status: 302, headers: { Location: "/login" } });
    }

    try {
      const form = await ctx.req.formData();
      const name = String(form.get("name") || "").trim();
      const description = String(form.get("description") || "").trim();

      if (!name) {
        return new Response(null, {
          status: 302,
          headers: { Location: "/dashboard/projects/new?error=Name is required" },
        });
      }

      const projectData: CreateProjectRequest = { Name: name, Description: description };
      await createProject(projectData, token);

      return new Response(null, {
        status: 302,
        headers: { Location: "/dashboard/projects" },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error creating project";
      return new Response(null, {
        status: 302,
        headers: { Location: `/dashboard/projects/new?error=${encodeURIComponent(message)}` },
      });
    }
  },
});

export default define.page(function NewProjectPage(ctx) {
  const { user } = ctx.data as {
    user: { name: string; email: string; role: string; formattedRole: string };
  };

  const url = new URL(ctx.req.url);
  const error = url.searchParams.get("error");

  const navItems: NavItem[] = [
    { title: "Dashboard", href: "/dashboard", iconName: "dashboard" },
    { title: "Projects", href: "/dashboard/projects", iconName: "folder" },
    { title: "Tasks", href: "/dashboard/tasks", iconName: "task" },
    { title: "Team", href: "/dashboard/team", iconName: "group" },
    { title: "Users", href: "/dashboard/users", iconName: "person" },
  ];

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Dashboard", href: "/dashboard" },
    { title: "Projects", href: "/dashboard/projects" },
    { title: "New Project", href: "/dashboard/projects/new" },
  ];

  return (
    <>
      <Head>
        <title>New Project - WorkflowS</title>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
      </Head>

      <AppLayout user={user} navItems={navItems} breadcrumbs={breadcrumbs}>
        <div class="max-w-2xl mx-auto">
          <div class="bg-white shadow rounded-lg p-6">
            <h1 class="text-2xl font-semibold mb-4 text-gray-800">Create New Project</h1>
            {error && (
              <div class="mb-4 rounded border border-red-300 bg-red-50 text-red-700 px-3 py-2 text-sm">
                {error}
              </div>
            )}
            <form method="POST" class="space-y-4">
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700">Project Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                  placeholder="Enter project name"
                  required
                />
              </div>
              <div>
                <label for="description" class="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                  placeholder="Enter project description"
                />
              </div>
              <div class="flex justify-end space-x-3">
                <a
                  href="/dashboard/projects"
                  class="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md"
                >
                  Cancel
                </a>
                <button
                  type="submit"
                  class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      </AppLayout>
    </>
  );
});