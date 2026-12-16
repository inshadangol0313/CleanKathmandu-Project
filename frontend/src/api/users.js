import { api } from "./client";

export function getUsers({ search, role } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (role && role !== "All") params.set("role", role);
  const query = params.toString();
  return api(`/users${query ? `?${query}` : ""}`);
}

export function createUser(data) {
  return api("/users", { method: "POST", body: data });
}

export function updateUser(id, data) {
  return api(`/users/${id}`, { method: "PUT", body: data });
}

export function updateUserRole(id, role) {
  return api(`/users/${id}/role`, { method: "PATCH", body: { role } });
}

export function deleteUser(id) {
  return api(`/users/${id}`, { method: "DELETE" });
}
