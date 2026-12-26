import { useRef, useState } from "react";
import Button from "../ui/Button";
import { removeGuideline, uploadGuideline } from "../../api/schedules";

export default function GuidelineUploader({ schedule, onUpdated, onError }) {
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      onError?.("Route guideline must be a PDF file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      onError?.("PDF must be 5 MB or smaller.");
      return;
    }

    setBusy(true);
    try {
      const updated = await uploadGuideline(schedule.id, file);
      onUpdated?.(updated);
    } catch (err) {
      onError?.(err.message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function handleRemove() {
    setBusy(true);
    try {
      const updated = await removeGuideline(schedule.id);
      onUpdated?.(updated);
    } catch (err) {
      onError?.(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100">
        {busy ? "Uploading..." : schedule.has_guideline ? "Replace PDF" : "Upload PDF"}
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          disabled={busy}
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {schedule.has_guideline && (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={busy}
          className="px-2 py-1 text-[11px] text-red-600 hover:bg-red-50 hover:text-red-700"
          onClick={handleRemove}
        >
          Remove PDF
        </Button>
      )}
    </div>
  );
}
