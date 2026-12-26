import { useEffect, useState } from "react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Input from "../ui/Input";
import { WARDS } from "../../data/scheduleData";
import { uploadUrl } from "../../utils/urls";
import { validateReport } from "../../utils/validators";

const WASTE_TYPES = ["Organic", "Recyclable", "Mixed", "Residual"];
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ReportForm({
  initial = null,
  defaultName = "",
  defaultWard = 4,
  title = "Report a missed pickup",
  subtitle = "Tell us what happened. You will get a tracking ID and can follow the status.",
  submitLabel = "Submit report",
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    ward: initial?.ward ?? defaultWard ?? 4,
    address: initial?.address ?? "",
    wasteType: initial?.waste_type ?? "Organic",
    missedDate: initial?.missed_date ?? new Date().toISOString().slice(0, 10),
    description: initial?.description ?? "",
    photoName: initial?.photo_name ?? "",
    photoFile: null,
  });
  const [previewUrl, setPreviewUrl] = useState(
    initial?.photo_preview ? uploadUrl(initial.photo_preview) : "",
  );
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "ward" ? Number(value) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handlePhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!PHOTO_TYPES.includes(file.type)) {
      setServerError("Photo must be JPEG, PNG, or WebP.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setServerError("Photo must be 5 MB or smaller.");
      return;
    }
    setServerError("");
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setForm((prev) => ({
      ...prev,
      photoName: file.name,
      photoFile: file,
    }));
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateReport(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setServerError(err.message || "Could not save report");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="p-6 sm:p-8">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <Alert>{serverError}</Alert>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="reporterName"
            label="Name"
            value={initial?.reporter_name ?? defaultName}
            disabled
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ward" className="text-xs font-semibold text-slate-700">
              Ward
            </label>
            <select
              id="ward"
              name="ward"
              value={form.ward}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
            >
              {WARDS.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} &middot; {w.area}
                </option>
              ))}
            </select>
            {errors.ward && (
              <p className="text-xs font-medium text-red-600">{errors.ward}</p>
            )}
          </div>
        </div>

        <Input
          id="address"
          name="address"
          label="Address or landmark"
          placeholder="Near the temple chowk, Ward 3"
          value={form.address}
          onChange={handleChange}
          error={errors.address}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wasteType" className="text-xs font-semibold text-slate-700">
              Waste type
            </label>
            <select
              id="wasteType"
              name="wasteType"
              value={form.wasteType}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
            >
              {WASTE_TYPES.map((wt) => (
                <option key={wt} value={wt}>
                  {wt}
                </option>
              ))}
            </select>
            {errors.wasteType && (
              <p className="text-xs font-medium text-red-600">{errors.wasteType}</p>
            )}
          </div>

          <Input
            id="missedDate"
            name="missedDate"
            type="date"
            label="Date missed"
            value={form.missedDate}
            onChange={handleChange}
            error={errors.missedDate}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="description" className="text-xs font-semibold text-slate-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            placeholder="The truck did not collect the organic waste this morning. Bags are still outside the gate."
            value={form.description}
            onChange={handleChange}
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.description
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                : "border-slate-200 focus:border-brand-600 focus:ring-brand-600/15"
            }`}
          />
          {errors.description && (
            <p className="text-xs font-medium text-red-600">{errors.description}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="photo" className="text-xs font-semibold text-slate-700">
            Photo (optional &middot; JPEG, PNG, or WebP up to 5 MB)
          </label>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Preview"
                className="h-14 w-14 rounded-lg border border-slate-200 object-cover"
              />
            ) : (
              <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-200/70 text-slate-500">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </span>
            )}
            <div className="flex-1">
              <input
                id="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhoto}
                className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-brand-700 hover:file:bg-brand-100 cursor-pointer"
              />
              {form.photoName && (
                <p className="mt-1 text-[11px] text-slate-500">
                  Selected: {form.photoName}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap gap-3">
          <Button type="submit" size="lg" disabled={submitting} className="flex-1">
            {submitting ? "Submitting..." : submitLabel}
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" size="lg" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
