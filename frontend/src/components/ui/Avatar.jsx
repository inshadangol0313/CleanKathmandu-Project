import { useState } from "react";
import { uploadUrl } from "../../utils/urls";

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-24 w-24 text-xl",
};

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "CK"
  );
}

export default function Avatar({ user, src, size = "md", className = "" }) {
  const resolvedSrc = src || uploadUrl(user?.avatar_path);
  const [failedSrc, setFailedSrc] = useState("");
  const showImage = Boolean(resolvedSrc) && failedSrc !== resolvedSrc;

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-brand-100 bg-brand-50 font-bold text-brand-700 ${sizes[size]} ${className}`}
    >
      {showImage ? (
        <img
          src={resolvedSrc}
          alt={user?.name || "Profile picture"}
          onError={() => setFailedSrc(resolvedSrc)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{getInitials(user?.name)}</span>
      )}
    </div>
  );
}
