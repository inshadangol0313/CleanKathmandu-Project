import { useEffect, useRef, useState } from "react";
import Avatar from "../ui/Avatar";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import { removeAvatar, uploadAvatar } from "../../api/profile";
import { validateAvatarFile } from "../../utils/validators";

export default function AvatarUploader({ user, onUserChange }) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const isResident = user?.role === "resident";

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleSelect(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setNotice("");
    const err = validateAvatarFile(selected);
    if (err) {
      setError(err);
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setError("");
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  }

  async function handleUpload() {
    if (!file) return;
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const data = await uploadAvatar(file);
      onUserChange?.(data.user);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl("");
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
      setNotice("Profile picture updated.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const data = await removeAvatar();
      onUserChange?.(data.user);
      setNotice("Profile picture removed.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar user={user} src={previewUrl} size="lg" />
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-bold text-slate-900">
              Profile picture
            </h2>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                isResident
                  ? "bg-amber-50 text-amber-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {isResident ? "Mandatory for residents" : "Optional for admins"}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            JPEG, PNG, or WebP &middot; Maximum size 2 MB.
          </p>
        </div>
      </div>

      <Alert variant="success">{notice}</Alert>
      <Alert variant="error">{error}</Alert>

      <div className="flex flex-wrap items-center gap-2.5">
        <label className="inline-flex cursor-pointer items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
          Choose image
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleSelect}
            className="hidden"
          />
        </label>

        {file && (
          <Button size="sm" onClick={handleUpload} disabled={busy}>
            {busy ? "Uploading..." : "Save photo"}
          </Button>
        )}

        {!isResident && user?.avatar_path && !file && (
          <Button
            size="sm"
            variant="outline"
            onClick={handleRemove}
            disabled={busy}
          >
            Remove photo
          </Button>
        )}
      </div>
    </div>
  );
}
