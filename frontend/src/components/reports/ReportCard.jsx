import Card from "../ui/Card";
import Button from "../ui/Button";
import { uploadUrl } from "../../utils/urls";

const statusBadge = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "Under review": "bg-sky-50 text-sky-700 border-sky-200",
  Resolved: "bg-brand-50 text-brand-700 border-brand-200",
};

const steps = ["Pending", "Under review", "Resolved"];

export default function ReportCard({
  report,
  canEdit = false,
  canDelete = false,
  onEdit,
  onDelete,
}) {
  const activeStep = steps.indexOf(report.status);
  const photoSrc = uploadUrl(report.photo_preview);

  return (
    <Card className="p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          {photoSrc ? (
            <img
              src={photoSrc}
              alt={report.photo_name || "Report attachment"}
              className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-slate-900">
                {report.tracking_code}
              </span>
              <span className="text-xs text-slate-500">
                Ward {report.ward} &middot; {report.waste_type} &middot;{" "}
                {report.missed_date}
              </span>
            </div>
            <p className="mt-0.5 text-xs font-medium text-slate-700">
              {report.address}
            </p>
            <p className="mt-1 text-xs text-slate-500">{report.description}</p>
            <p className="mt-1.5 text-[11px] font-medium text-brand-700">
              Latest update: {report.latest_update}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <div className="flex items-center gap-1.5">
            {steps.map((step, index) => {
              const reached = index <= activeStep;
              return (
                <div key={step} className="flex items-center gap-1.5">
                  <span
                    title={step}
                    className={`h-2.5 w-2.5 rounded-full ${
                      reached
                        ? report.status === "Pending" && index === 0
                          ? "bg-amber-500"
                          : "bg-brand-600"
                        : "bg-slate-200"
                    }`}
                  />
                  {index < steps.length - 1 && (
                    <span
                      className={`h-0.5 w-7 ${
                        index < activeStep ? "bg-brand-600" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                statusBadge[report.status] ?? statusBadge.Pending
              }`}
            >
              {report.status}
            </span>

            {canEdit && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onEdit?.(report)}
              >
                Edit
              </Button>
            )}
            {canDelete && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="text-red-600 hover:bg-red-50 hover:text-red-700"
                onClick={() => onDelete?.(report)}
              >
                Delete
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
