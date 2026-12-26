import { api } from "./client";

function toUserFormData(data) {
  const form = new FormData();
  form.append("name", data.name);
  form.append("email", data.email);
  form.append("phone", data.phone);
  form.append("ward", String(data.ward));
  form.append("role", data.role);
  if (data.password) form.append("password", data.password);
  if (data.avatarFile instanceof File) form.append("avatar", data.avatarFile);
  return form;
}

export function getUsers({ search, role } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (role && role !== "All") params.set("role", role);
  const query = params.toString();
  return api(`/users${query ? `?${query}` : ""}`);
}

export function createUser(data) {
  return api("/users", {
    method: "POST",
    body: data.avatarFile instanceof File ? toUserFormData(data) : data,
  });
}

export function updateUser(id, data) {
  return api(`/users/${id}`, {
    method: "PUT",
    body: data.avatarFile instanceof File ? toUserFormData(data) : data,
  });
}

export function updateUserRole(id, role) {
  return api(`/users/${id}/role`, { method: "PATCH", body: { role } });
}

export function deleteUser(id) {
  return api(`/users/${id}`, { method: "DELETE" });
}
