/**
 * RentEase API Service
 * Central HTTP client for communicating with the Express backend.
 */

const API_BASE = "http://localhost:5000/api";

// ─── Helpers ─────────────────────────────────────────────────

const getToken = (): string | null => {
  try {
    const raw = localStorage.getItem("rentease_user");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.token || null;
  } catch {
    return null;
  }
};

const authHeaders = (): HeadersInit => {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async (res: Response) => {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
};

// ─── Auth ────────────────────────────────────────────────────

export const apiLogin = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
};

export const apiSignup = async (data: {
  name: string;
  email: string;
  phone: string;
  password: string;
  city: string;
}) => {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const apiGetMe = async () => {
  const res = await fetch(`${API_BASE}/auth/me`, { headers: authHeaders() });
  return handleResponse(res);
};

// ─── Products ────────────────────────────────────────────────

export const apiGetProducts = async (params?: Record<string, string>) => {
  const query = params ? "?" + new URLSearchParams(params).toString() : "";
  const res = await fetch(`${API_BASE}/products${query}`, { headers: authHeaders() });
  return handleResponse(res);
};

export const apiGetProduct = async (id: string) => {
  const res = await fetch(`${API_BASE}/products/${id}`, { headers: authHeaders() });
  return handleResponse(res);
};

export const apiAddProduct = async (data: any) => {
  const res = await fetch(`${API_BASE}/products`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const apiUpdateProduct = async (id: string, data: any) => {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const apiDeleteProduct = async (id: string) => {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return handleResponse(res);
};

// ─── Orders ──────────────────────────────────────────────────

export const apiCreateOrder = async (data: any) => {
  const res = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const apiGetMyOrders = async () => {
  const res = await fetch(`${API_BASE}/orders`, { headers: authHeaders() });
  return handleResponse(res);
};

export const apiGetOrder = async (orderId: string) => {
  const res = await fetch(`${API_BASE}/orders/${orderId}`, { headers: authHeaders() });
  return handleResponse(res);
};

// ─── Maintenance ─────────────────────────────────────────────

export const apiCreateMaintenance = async (data: {
  product: string;
  description: string;
  priority?: string;
}) => {
  const res = await fetch(`${API_BASE}/maintenance`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const apiGetMyMaintenance = async () => {
  const res = await fetch(`${API_BASE}/maintenance`, { headers: authHeaders() });
  return handleResponse(res);
};

// ─── Admin ───────────────────────────────────────────────────

export const apiAdminGetStats = async () => {
  const res = await fetch(`${API_BASE}/admin/stats`, { headers: authHeaders() });
  return handleResponse(res);
};

export const apiAdminGetOrders = async (params?: Record<string, string>) => {
  const query = params ? "?" + new URLSearchParams(params).toString() : "";
  const res = await fetch(`${API_BASE}/admin/orders${query}`, { headers: authHeaders() });
  return handleResponse(res);
};

export const apiAdminUpdateOrderStatus = async (orderId: string, status: string) => {
  const res = await fetch(`${API_BASE}/admin/orders/${orderId}/status`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  return handleResponse(res);
};

export const apiAdminGetCustomers = async () => {
  const res = await fetch(`${API_BASE}/admin/customers`, { headers: authHeaders() });
  return handleResponse(res);
};

export const apiAdminGetMaintenance = async () => {
  const res = await fetch(`${API_BASE}/admin/maintenance`, { headers: authHeaders() });
  return handleResponse(res);
};

export const apiAdminUpdateMaintenanceStatus = async (id: string, status: string) => {
  const res = await fetch(`${API_BASE}/admin/maintenance/${id}/status`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  return handleResponse(res);
};

// ─── Health Check ────────────────────────────────────────────

export const apiHealthCheck = async () => {
  try {
    const res = await fetch(`${API_BASE}/health`);
    return res.ok;
  } catch {
    return false;
  }
};
