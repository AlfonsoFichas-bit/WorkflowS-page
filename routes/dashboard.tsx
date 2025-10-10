import { Head } from "fresh/runtime";
import { define } from "../utils.ts";
import { decodeJwtPayload, COOKIE_TOKEN_NAME } from "../lib/auth.ts";
import { getProjects } from "../lib/projects.ts";
import StatCard from "../components/StatCard.tsx";
import AppLayout from "../islands/AppLayout.tsx"; // Use the new AppLayout
import type { NavItem, BreadcrumbItem } from "../islands/AppLayout.tsx"; // Import types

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

export default define.page(async function Dashboard(ctx) {
  const cookies = parseCookies(ctx.req.headers.get("cookie"));
  const token = cookies[COOKIE_TOKEN_NAME];
  let projectsCount = 0;
  if (token) {
    try {
      const projects = await getProjects(token);
      projectsCount = projects.length;
    } catch (error) {
      console.error("Error fetching projects count:", error);
    }
  }
  const claims = decodeJwtPayload(token) ?? {};

  const name = String((claims?.nam ?? claims?.name ?? "Usuario"));
  const role = String((claims?.rol ?? claims?.role ?? "user"));
  const sub = String((claims?.sub ?? ""));

  const user = {
    name,
    email: String(claims?.email ?? "user@example.com"),
    role,
    formattedRole: role.charAt(0).toUpperCase() + role.slice(1)
  };

  // Data for the new layout
  const navItems: NavItem[] = [
    { title: "Dashboard", href: "/dashboard", iconName: "dashboard" },
    { title: "Projects", href: "/dashboard/projects", iconName: "folder" },
    { title: "Tasks", href: "/dashboard/tasks", iconName: "task" },
    { title: "Team", href: "/dashboard/team", iconName: "group" },
    { title: "Users", href: "/dashboard/users", iconName: "person" },
  ];

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Dashboard", href: "/dashboard" }
  ];

  return (
    <>
      <Head>
        <title>Dashboard - WorkflowS</title>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
      </Head>

      <AppLayout user={user} navItems={navItems} breadcrumbs={breadcrumbs}>
        <div class="max-w-7xl mx-auto">
          {/* The h1 is now handled by the Heading component, but we can leave this for now */}
          {/* <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Dashboard</h1> */}
          
          <div class="bg-white shadow rounded-lg overflow-hidden">
            <div class="px-4 py-5 sm:px-6">
              <h3 class="text-lg leading-6 font-medium text-gray-900">Información del Usuario</h3>
              <p class="mt-1 max-w-2xl text-sm text-gray-500">Detalles personales y de la cuenta.</p>
            </div>
            <div class="border-t border-gray-200 divide-y divide-gray-200">
              <div class="px-4 py-5 grid grid-cols-3 gap-4">
                <dt class="text-sm font--medium text-gray-500">Nombre</dt>
                <dd class="mt-1 text-sm text-gray-900 col-span-2">{name}</dd>
              </div>
              <div class="px-4 py-5 grid grid-cols-3 gap-4">
                <dt class="text-sm font-medium text-gray-500">Rol</dt>
                <dd class="mt-1 text-sm text-gray-900 col-span-2">{role}</dd>
              </div>
              <div class="px-4 py-5 grid grid-cols-3 gap-4">
                <dt class="text-sm font-medium text-gray-500">ID</dt>
                <dd class="mt-1 text-sm text-gray-900 col-span-2">{sub}</dd>
              </div>
            </div>
          </div>

           <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
             <StatCard title="Proyectos" value={projectsCount} subtitle="Proyectos activos" color="blue" />
             <StatCard title="Tareas" value={0} subtitle="Tareas asignadas" color="green" />
             <StatCard title="Equipos" value={0} subtitle="Equipos activos" color="purple" />
           </div>
        </div>
      </AppLayout>
    </>
  );
});
