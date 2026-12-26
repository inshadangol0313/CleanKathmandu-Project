import { useEffect, useState } from "react";
import Avatar from "../ui/Avatar";
import Alert from "../ui/Alert";
import { getScheduleSubscribers } from "../../api/schedules";

export default function SubscriberList({ scheduleId }) {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    getScheduleSubscribers(scheduleId)
      .then((data) => {
        if (!ignore) setSubscribers(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [scheduleId]);

  if (loading) {
    return <p className="text-[11px] text-slate-500">Loading subscribers...</p>;
  }
  if (error) {
    return <Alert variant="error">{error}</Alert>;
  }
  if (subscribers.length === 0) {
    return (
      <p className="text-[11px] text-slate-500">
        No residents subscribed to this route yet.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {subscribers.map((sub) => (
        <div
          key={sub.id}
          className="flex items-center justify-between rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-2 text-xs"
        >
          <div className="flex items-center gap-2.5">
            <Avatar user={sub} size="sm" />
            <div>
              <p className="font-semibold text-slate-900">{sub.name}</p>
              <p className="text-[11px] text-slate-500">{sub.email}</p>
            </div>
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            Ward {sub.ward}
          </span>
        </div>
      ))}
    </div>
  );
}
