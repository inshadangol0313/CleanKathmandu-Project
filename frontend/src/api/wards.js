import { api } from "./client";

export function getWards() {
  return api("/wards");
}
