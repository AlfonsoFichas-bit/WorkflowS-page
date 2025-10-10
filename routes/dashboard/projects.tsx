import { Head } from "fresh/runtime";
import { define } from "../../utils.ts";
import { decodeJwtPayload, COOKIE_TOKEN_NAME } from "../../lib/auth.ts";
import { getProjects, type Project } from "../../lib/projects.ts";
import AppLayout from "../../islands/AppLayout.tsx";
import type { NavItem, BreadcrumbItem } from "../../islands/AppLayout.tsx";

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

export default define.page(async function ProjectsPage(ctx) {
  const cookies = parseCookies(ctx.req.headers.get("cookie"));
  const token = cookies[COOKIE_TOKEN_NAME];
  let projects: Project[] = [];
  let user: { name: string; email: string; role: string; formattedRole: string } | null = null;
  let error: string | undefined;

  if (!token) {
    return new Response(null, { status: 302, headers: { Location: "/login" } });
  }

  try {
    projects = await getProjects(token);
    const claims = decodeJwtPayload(token) as Record<string, unknown> | null ?? {};
    const name = String(claims?.nam ?? claims?.name ?? "Usuario");
    const role = String(claims?.rol ?? claims?.role ?? "user");
    user = {
      name,
      email: String(claims?.email ?? "user@example.com"),
      role,
      formattedRole: role.charAt(0).toUpperCase() + role.slice(1),
    };
  } catch (err) {
    console.error("Error fetching projects:", err);
    projects = [];
    error = "Failed to load projects";
  }

  if (!user) {
    return new Response(null, { status: 302, headers: { Location: "/login" } });
  }

  if (!user) {
    return (
      <div class="min-h-screen flex items-center justify-center">
        <p>Please log in to view projects.</p>
      </div>
    );
  }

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
  ];

  return (
    <>
      <Head>
        <title>Projects - WorkflowS</title>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
      </Head>

      <AppLayout user={user} navItems={navItems} breadcrumbs={breadcrumbs}>
        <div class="max-w-7xl mx-auto">
          <div class="mb-6 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Projects</h1>
            <a href="/dashboard/projects/new" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md inline-block">
              New Project
            </a>
          </div>

          {error && (
            <div class="mb-4 rounded border border-red-300 bg-red-50 text-red-700 px-3 py-2 text-sm">
              {error}
            </div>
          )}

          <div class="bg-white shadow rounded-lg overflow-hidden">
            <div class="px-4 py-5 sm:px-6">
              <h3 class="text-lg leading-6 font-medium text-gray-900">Your Projects</h3>
              <p class="mt-1 max-w-2xl text-sm text-gray-500">Manage your projects here.</p>
            </div>
            <div class="border-t border-gray-200">
              {projects.length === 0 ? (
                <div class="px-4 py-5 text-center text-gray-500">
                  No projects found. Create your first project!
                </div>
              ) : (
                <ul class="divide-y divide-gray-200">
                  {projects.map((project) => (
                    <li key={project.ID} class="px-4 py-4">
                      <div class="flex items-center justify-between">
                        <div>
                          <h4 class="text-sm font-medium text-gray-900">{project.Name}</h4>
                          <p class="text-sm text-gray-500">{project.Description}</p>
                          <p class="text-xs text-gray-400">Status: {project.Status}</p>
                        </div>
                        <div class="text-sm text-gray-500">
                          Created: {new Date(project.CreatedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </AppLayout>
    </>
  );
});