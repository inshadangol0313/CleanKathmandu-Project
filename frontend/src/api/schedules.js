import { api } from "./client";

const API_URL = import.meta.env.VITE_API_URL || "/api";

export function getSchedules({ ward, wasteType, search } = {}) {
  const params = new URLSearchParams();
  if (ward) params.set("ward", ward);
  if (wasteType && wasteType !== "All") params.set("wasteType", wasteType);
  if (search) params.set("search", search);
  const query = params.toString();
  return api(`/schedules${query ? `?${query}` : ""}`);
}

export function createSchedule(data) {
  return api("/schedules", { method: "POST", body: data });
}

export function updateSchedule(id, data) {
  return api(`/schedules/${id}`, { method: "PUT", body: data });
}

export function deleteSchedule(id) {
  return api(`/schedules/${id}`, { method: "DELETE" });
}

export function subscribeSchedule(id) {
  return api(`/schedules/${id}/subscribe`, { method: "POST" });
}

export function unsubscribeSchedule(id) {
  return api(`/schedules/${id}/subscribe`, { method: "DELETE" });
}

export function getScheduleSubscribers(id) {
  return api(`/schedules/${id}/subscribers`);
}

export function uploadGuideline(id, file) {
  const form = new FormData();
  form.append("file", file);
  return api(`/schedules/${id}/guideline`, { method: "PUT", body: form });
}

export function removeGuideline(id) {
  return api(`/schedules/${id}/guideline`, { method: "DELETE" });
}

export function guidelineUrl(id) {
  return `${API_URL}/schedules/${id}/guideline`;
}
