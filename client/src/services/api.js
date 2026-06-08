const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

function authHeaders() {
  const token = localStorage.getItem("avs-token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message || "Request failed");
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) return response.json();
  return response.text();
}

export const api = {
  login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  projects: () => request("/projects"),
  createProject: (payload) => request("/projects", { method: "POST", body: JSON.stringify(payload) }),
  project: (id) => request(`/projects/${id}`),
  memory: (id, query) => request(`/projects/${id}/memory?q=${encodeURIComponent(query)}`),
  runNext: (id) => request(`/workflows/${id}/next`, { method: "POST" }),
  runAuto: (id) => request(`/workflows/${id}/auto`, { method: "POST" }),
  runAgent: (id, key) => request(`/workflows/${id}/agents/${key}/run`, { method: "POST" }),
  approveAgent: (id, key) => request(`/workflows/${id}/agents/${key}/approve`, { method: "POST" }),
  editAgent: (id, key, markdown) =>
    request(`/workflows/${id}/agents/${key}/edit`, { method: "POST", body: JSON.stringify({ markdown }) }),
  boardroom: (payload) => request("/boardroom", { method: "POST", body: JSON.stringify(payload) }),
  analytics: () => request("/analytics"),
  email: (id, email) => request(`/exports/${id}/email`, { method: "POST", body: JSON.stringify({ email }) }),
  downloadExport: async (id, type) => {
    const response = await fetch(`${API_URL}/exports/${id}/${type}`, {
      headers: authHeaders()
    });
    if (!response.ok) throw new Error("Export failed");
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `venture-blueprint.${type === "markdown" ? "md" : type}`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.URL.revokeObjectURL(url);
  }
};
