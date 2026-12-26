import { api } from "./client";

export function updateProfile(data) {
  return api("/profile", { method: "PUT", body: data });
}

export function uploadAvatar(file) {
  const form = new FormData();
  form.append("avatar", file);
  return api("/profile/avatar", { method: "PUT", body: form });
}

export function removeAvatar() {
  return api("/profile/avatar", { method: "DELETE" });
}
