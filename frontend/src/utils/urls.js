const UPLOADS_BASE = import.meta.env.VITE_UPLOADS_URL || "/uploads";

export function uploadUrl(relativeOrFullPath) {
  if (!relativeOrFullPath) return "";
  if (
    relativeOrFullPath.startsWith("http://") ||
    relativeOrFullPath.startsWith("https://") ||
    relativeOrFullPath.startsWith("data:") ||
    relativeOrFullPath.startsWith("/uploads/")
  ) {
    return relativeOrFullPath;
  }
  return `${UPLOADS_BASE}/${relativeOrFullPath}`;
}
