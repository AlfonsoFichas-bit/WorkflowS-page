import { API_BASE_URL } from "./auth.ts";

export interface Project {
  ID: number;
  Name: string;
  Description: string;
  Status: string;
  StartDate: string | null;
  EndDate: string | null;
  CreatedByID: number;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface CreateProjectRequest {
  Name: string;
  Description: string;
}

export interface UpdateProjectRequest {
  Name?: string;
  Description?: string;
  Status?: string;
  StartDate?: string;
  EndDate?: string;
}

export interface ApiError {
  error: string;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit,
  token: string,
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const resp = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await resp.json().catch(() => ({} as unknown));

  if (!resp.ok) {
    const err = (data as ApiError)?.error ?? resp.statusText;
    throw new Error(String(err));
  }

  return data as T;
}

export async function getProjects(token: string): Promise<Project[]> {
  return await apiRequest<Project[]>("/api/projects", { method: "GET" }, token);
}

export async function getProject(id: number, token: string): Promise<Project> {
  return await apiRequest<Project>(`/api/projects/${id}`, { method: "GET" }, token);
}

export async function createProject(
  project: CreateProjectRequest,
  token: string,
): Promise<Project> {
  return await apiRequest<Project>("/api/projects", {
    method: "POST",
    body: JSON.stringify(project),
  }, token);
}

export async function updateProject(
  id: number,
  updates: UpdateProjectRequest,
  token: string,
): Promise<Project> {
  return await apiRequest<Project>(`/api/projects/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  }, token);
}

export async function deleteProject(id: number, token: string): Promise<void> {
  await apiRequest(`/api/projects/${id}`, { method: "DELETE" }, token);
}