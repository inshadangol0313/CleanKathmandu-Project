import { api } from "./client";

export function getReports({ ward, status, search } = {}) {
  const params = new URLSearchParams();
  if (ward) params.set("ward", ward);
  if (status && status !== "All") params.set("status", status);
  if (search) params.set("search", search);
  const query = params.toString();
  return api(`/reports${query ? `?${query}` : ""}`);
}

export function getReportStats() {
  return api("/reports/stats");
}

export function createReport(data) {
  return api("/reports", { method: "POST", body: data });
}

export function updateReport(id, data) {
  return api(`/reports/${id}`, { method: "PUT", body: data });
}

export function updateReportStatus(id, data) {
  return api(`/reports/${id}/status`, { method: "PATCH", body: data });
}

export function deleteReport(id) {
  return api(`/reports/${id}`, { method: "DELETE" });
}
