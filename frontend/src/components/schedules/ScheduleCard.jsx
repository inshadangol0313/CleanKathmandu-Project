import { useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import GuidelineUploader from "./GuidelineUploader";
import SubscriberList from "./SubscriberList";
import { guidelineUrl } from "../../api/schedules";

const wasteBadge = {
  Organic: "bg-brand-50 text-brand-700",
  Recyclable: "bg-sky-50 text-sky-700",
  Mixed: "bg-slate-100 text-slate-700",
  Residual: "bg-amber-50 text-amber-700",
};

export default function ScheduleCard({
  schedule,
  user,
  onSubscribe,
  onUnsubscribe,
  onEdit,
  onDelete,
  onUpdated,
  onError,
}) {
  const [showSubscribers, setShowSubscribers] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isAdmin = user?.role === "admin";
  const isResident = user?.role === "resident";
  const canDownloadGuideline =
    schedule.has_guideline && (isAdmin || schedule.subscribed);

  return (
    <Card className="flex flex-col justify-between p-5">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-brand-600 uppercase">
              Ward {schedule.ward} &middot; {schedule.truck_code}
            </span>
            <h3 className="mt-1 text-base font-bold text-slate-900">
              {schedule.route_name}
            </h3>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              wasteBadge[schedule.waste_type] ?? wasteBadge.Mixed
            }`}
          >
            {schedule.waste_type}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
          <span>{schedule.day_of_week}</span>
          <span className="text-slate-300">&bull;</span>
          <span>{schedule.pickup_time}</span>
          <span className="text-slate-300">&bull;</span>
          <span className="text-slate-500">
            {schedule.subscriber_count ?? 0} subscribers
          </span>
        </div>

        {schedule.notice_text && (
          <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
            {schedule.notice_text}
          </p>
        )}
      </div>

      <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {canDownloadGuideline && (
            <a
              href={guidelineUrl(schedule.id)}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              Open Route PDF &rarr;
            </a>
          )}

          {isResident &&
            (schedule.subscribed ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onUnsubscribe?.(schedule)}
              >
                Alert on ✓ (Unsubscribe)
              </Button>
            ) : (
              <Button size="sm" onClick={() => onSubscribe?.(schedule)}>
                Enable 20m Alert
              </Button>
            ))}
        </div>

        {isAdmin && (
          <div className="space-y-2.5">
            <GuidelineUploader
              schedule={schedule}
              onUpdated={onUpdated}
              onError={onError}
            />

            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onEdit?.(schedule)}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowSubscribers((s) => !s)}
              >
                {showSubscribers ? "Hide subscribers" : "Subscribers"}
              </Button>
              {confirmDelete ? (
                <>
                  <Button
                    size="sm"
                    className="bg-red-600 hover:bg-red-700"
                    onClick={() => onDelete?.(schedule)}
                  >
                    Confirm
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete
                </Button>
              )}
            </div>

            {showSubscribers && <SubscriberList scheduleId={schedule.id} />}
          </div>
        )}
      </div>
    </Card>
  );
}
