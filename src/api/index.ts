const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

function jsonHeaders(token?: string) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

async function refreshTokenIfNeeded() {
  const token = localStorage.getItem('token');
  const refresh = localStorage.getItem('refresh');
  if (!token || !refresh) return token;
  // Basic expiry check via payload decode
  try {
    const [, payload] = token.split('.');
    const data = JSON.parse(atob(payload));
    const expMs = data.exp * 1000;
    const now = Date.now();
    // Refresh if less than 2 minutes remaining
    if (expMs - now < 2 * 60 * 1000) {
      const res = await fetch(`${API_URL}/api/token/refresh/`, {
        method: 'POST',
        headers: jsonHeaders(),
        body: JSON.stringify({ refresh })
      });
      if (res.ok) {
        const r = await res.json();
        if (r.access) {
          localStorage.setItem('token', r.access);
          return r.access;
        }
      }
    }
  } catch (e) {
    console.warn('Token decode/refresh failed', e);
  }
  return localStorage.getItem('token');
}

export async function registerUser(data: { name: string; email: string; password: string }) {
  const res = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (result?.token) {
    localStorage.setItem("token", result.token);
    if (result?.refresh) localStorage.setItem("refresh", result.refresh);
  }
  return result;
}

export async function loginUser(data: { email: string; password: string }) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (result?.token) {
    localStorage.setItem("token", result.token);
    if (result?.refresh) localStorage.setItem("refresh", result.refresh);
  }
  return result;
}

export async function fetchUser(token: string) {
  const res = await fetch(`${API_URL}/api/user/me`, { headers: jsonHeaders(token) });
  return res.json();
}

export async function createReport(token: string, formData: FormData) {
  token = await refreshTokenIfNeeded() || token;
  const res = await fetch(`${API_URL}/api/reports`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const data = await res.json();
    return data;
  } else {
    const text = await res.text();
    return { success: false, error: text, status: res.status };
  }
}

export async function listReports(token?: string) {
  token = await refreshTokenIfNeeded() || token || undefined;
  const res = await fetch(`${API_URL}/api/reports`, { headers: jsonHeaders(token || undefined) });
  return res.json();
}

export async function listMyReports(token: string) {
  token = await refreshTokenIfNeeded() || token;
  const res = await fetch(`${API_URL}/api/reports/mine`, { headers: jsonHeaders(token) });
  return res.json();
}

export async function getReportDetails(token: string, id: number) {
  token = await refreshTokenIfNeeded() || token;
  const res = await fetch(`${API_URL}/api/reports/${id}`, { headers: jsonHeaders(token) });
  return res.json();
}

export async function updateReportStatus(token: string, id: number, status: string, data?: any) {
  token = await refreshTokenIfNeeded() || token;
  const res = await fetch(`${API_URL}/api/reports/${id}`, {
    method: 'PATCH',
    headers: jsonHeaders(token),
    body: JSON.stringify({ status, ...data })
  });
  return res.json();
}

export async function listReportsPaginated(page: number, pageSize = 10) {
  const res = await fetch(`${API_URL}/api/reports?page=${page}&page_size=${pageSize}`);
  return res.json();
}

export async function deleteReport(token: string, id: number) {
  token = await refreshTokenIfNeeded() || token;
  const res = await fetch(`${API_URL}/api/reports/${id}`, { method: 'DELETE', headers: jsonHeaders(token) });
  return res.ok;
}

export async function listDepartments(token: string) {
  token = await refreshTokenIfNeeded() || token;
  const res = await fetch(`${API_URL}/api/departments`, { headers: jsonHeaders(token) });
  return res.json();
}
