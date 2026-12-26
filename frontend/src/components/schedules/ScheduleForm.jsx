import { useState } from "react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Input from "../ui/Input";
import { WARDS } from "../../data/scheduleData";
import { validateSchedule } from "../../utils/validators";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const WASTE_TYPES = ["Organic", "Recyclable", "Mixed", "Residual"];

export default function ScheduleForm({
  initial = null,
  title = "Add pickup schedule",
  submitLabel = "Save schedule",
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    ward: initial?.ward ?? 4,
    routeName: initial?.route_name ?? "",
    dayOfWeek: initial?.day_of_week ?? "Wednesday",
    wasteType: initial?.waste_type ?? "Organic",
    pickupTime: initial?.pickup_time ?? "7:30 AM",
    truckCode: initial?.truck_code ?? "KTM-04",
    noticeText: initial?.notice_text ?? "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateSchedule(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setServerError(err.message || "Could not save schedule");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
        >
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <Alert variant="error">{serverError}</Alert>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sched-ward" className="text-xs font-semibold text-slate-700">
              Ward
            </label>
            <select
              id="sched-ward"
              name="ward"
              value={form.ward}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900"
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

          <Input
            id="sched-route"
            name="routeName"
            label="Route name"
            placeholder="Baluwatar · Route A"
            value={form.routeName}
            onChange={handleChange}
            error={errors.routeName}
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="sched-day" className="text-xs font-semibold text-slate-700">
              Collection day
            </label>
            <select
              id="sched-day"
              name="dayOfWeek"
              value={form.dayOfWeek}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="sched-waste" className="text-xs font-semibold text-slate-700">
              Waste type
            </label>
            <select
              id="sched-waste"
              name="wasteType"
              value={form.wasteType}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900"
            >
              {WASTE_TYPES.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <Input
            id="sched-time"
            name="pickupTime"
            label="Pickup time"
            placeholder="7:35 AM"
            value={form.pickupTime}
            onChange={handleChange}
            error={errors.pickupTime}
          />

          <Input
            id="sched-truck"
            name="truckCode"
            label="Truck code"
            placeholder="KTM-04"
            value={form.truckCode}
            onChange={handleChange}
            error={errors.truckCode}
          />
        </div>

        <Input
          id="sched-notice"
          name="noticeText"
          label="Route notice (optional)"
          placeholder="Keep organic waste separate and ready by 7:15 AM."
          value={form.noticeText}
          onChange={handleChange}
        />

        <div className="flex justify-end gap-2.5">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
        </div>
      </form>
    </Card>
  );
}
