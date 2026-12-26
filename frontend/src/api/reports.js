import { api } from "./client";

function toReportFormData(data) {
  const form = new FormData();
  form.append("ward", String(data.ward));
  form.append("address", data.address);
  form.append("wasteType", data.wasteType);
  form.append("missedDate", data.missedDate);
  form.append("description", data.description);
  if (data.photoFile instanceof File) {
    form.append("photo", data.photoFile);
  }
  return form;
}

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
  return api("/reports", {
    method: "POST",
    body: data.photoFile instanceof File ? toReportFormData(data) : data,
  });
}

export function updateReport(id, data) {
  return api(`/reports/${id}`, {
    method: "PUT",
    body: data.photoFile instanceof File ? toReportFormData(data) : data,
  });
}

export function updateReportStatus(id, data) {
  return api(`/reports/${id}/status`, { method: "PATCH", body: data });
}

export function deleteReport(id) {
  return api(`/reports/${id}`, { method: "DELETE" });
}
