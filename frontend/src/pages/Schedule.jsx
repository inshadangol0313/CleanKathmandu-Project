import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import ScheduleCard from "../components/schedules/ScheduleCard";
import ScheduleForm from "../components/schedules/ScheduleForm";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import {
  createSchedule,
  deleteSchedule,
  getSchedules,
  subscribeSchedule,
  unsubscribeSchedule,
  updateSchedule,
} from "../api/schedules";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { SORTING_ITEMS, WARDS, WEEKLY_SCHEDULES } from "../data/scheduleData";

const wastePillColor = {
  Organic: "text-brand-700 bg-brand-50 border-brand-100",
  Recyclable: "text-sky-700 bg-sky-50 border-sky-200",
  Mixed: "text-slate-700 bg-slate-100 border-slate-200",
  "No pickup": "text-slate-400 bg-slate-50 border-slate-200",
};

export default function Schedule() {
  const { user, isAdmin } = useAuth();
  const [selectedWard, setSelectedWard] = useState(user?.ward ?? 4);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [routes, setRoutes] = useState([]);
  const [loadingRoutes, setLoadingRoutes] = useState(true);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [sortingQuery, setSortingQuery] = useState("banana peel");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getSchedules({ search: debouncedSearch.trim() })
      .then((data) => {
        if (ignore) return;
        setRoutes(data);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoadingRoutes(false);
      });
    return () => {
      ignore = true;
    };
  }, [debouncedSearch]);

  async function handleCreate(form) {
    const created = await createSchedule(form);
    setRoutes((prev) => [...prev, created]);
    setEditing(null);
    setNotice(`Added schedule for Ward ${created.ward} (${created.route_name}).`);
    setError("");
  }

  async function handleUpdate(form) {
    const updated = await updateSchedule(editing.id, form);
    setRoutes((prev) =>
      prev.map((r) => (r.id === updated.id ? { ...r, ...updated } : r)),
    );
    setEditing(null);
    setNotice(`Updated schedule for ${updated.route_name}.`);
    setError("");
  }

  async function handleDelete(schedule) {
    setNotice("");
    setError("");
    try {
      await deleteSchedule(schedule.id);
      setRoutes((prev) => prev.filter((r) => r.id !== schedule.id));
      setNotice(`Deleted ${schedule.route_name}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSubscribe(schedule) {
    setNotice("");
    setError("");
    try {
      await subscribeSchedule(schedule.id);
      setRoutes((prev) =>
        prev.map((r) =>
          r.id === schedule.id
            ? {
                ...r,
                subscribed: true,
                subscriber_count: (r.subscriber_count ?? 0) + 1,
              }
            : r,
        ),
      );
      setNotice(`20-minute pickup alert enabled for ${schedule.route_name}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUnsubscribe(schedule) {
    setNotice("");
    setError("");
    try {
      await unsubscribeSchedule(schedule.id);
      setRoutes((prev) =>
        prev.map((r) =>
          r.id === schedule.id
            ? {
                ...r,
                subscribed: false,
                subscriber_count: Math.max(0, (r.subscriber_count ?? 1) - 1),
              }
            : r,
        ),
      );
      setNotice(`Unsubscribed from ${schedule.route_name}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  const week = WEEKLY_SCHEDULES[selectedWard] ?? WEEKLY_SCHEDULES[4];
  const normalizedSorting = sortingQuery.trim().toLowerCase();
  const sortingMatches = normalizedSorting
    ? SORTING_ITEMS.filter(
        (s) =>
          s.item.includes(normalizedSorting) ||
          s.bin.toLowerCase().includes(normalizedSorting) ||
          s.detail.toLowerCase().includes(normalizedSorting),
      )
    : SORTING_ITEMS.slice(0, 3);

  const subscribedCount = routes.filter((r) => r.subscribed).length;
  const visibleRoutes =
    tab === "mine" ? routes.filter((r) => r.subscribed) : routes;
  const isEditingExisting = Boolean(editing?.id);

  return (
    <section className="bg-[#F4F6F9] py-8 sm:py-10">
      <Container className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Weekly pickup schedule
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              View collection days for your ward, enable route alerts, and download ward sorting PDFs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isAdmin && (
              <Button
                size="sm"
                onClick={() => {
                  setNotice("");
                  setError("");
                  setEditing({});
                }}
              >
                + Add pickup schedule
              </Button>
            )}
            <select
              aria-label="Your ward"
              value={selectedWard}
              onChange={(e) => setSelectedWard(Number(e.target.value))}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 focus:border-brand-600 focus:outline-none"
            >
              {WARDS.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name} &middot; {w.area}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 7-Day Schedule Calendar */}
        <Card className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-800">Collection days</span>
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                Organic
              </span>
              <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700">
                Recyclable
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                Mixed
              </span>
            </div>
            <span className="text-xs text-slate-400">Kathmandu Ward {selectedWard}</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {week.map((day) => (
              <div
                key={day.day}
                className={`flex flex-col items-center rounded-2xl border p-4 text-center transition-colors ${
                  day.isToday
                    ? "border-amber-300 bg-amber-50/70 shadow-xs"
                    : "border-slate-200/80 bg-white"
                }`}
              >
                <span className="text-[10px] font-bold tracking-wider text-slate-400">
                  {day.day}
                </span>
                <span className="mt-1 text-xl font-extrabold text-slate-900">
                  {day.date}
                </span>
                <span
                  className={`mt-3 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    wastePillColor[day.waste] ?? wastePillColor.Mixed
                  }`}
                >
                  {day.waste}
                </span>
                <span className="mt-2 text-[11px] font-medium text-slate-500">
                  {day.time}
                </span>
                {day.isToday && (
                  <span className="mt-2 text-[10px] font-bold text-amber-700">
                    Today
                  </span>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Ward Pickup Routes CRUD Section */}
        <div className="space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Ward pickup routes &amp; alerts
              </h2>
              <p className="text-xs text-slate-500">
                {isAdmin
                  ? "Create, edit, delete routes, upload PDF guidelines, and view resident subscribers."
                  : "Subscribe to routes in your ward to receive 20-minute arrival alerts and download route PDFs."}
              </p>
            </div>

            {user?.role === "resident" && (
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setTab("all")}
                  className={`rounded-lg px-3 py-1.5 font-semibold cursor-pointer ${
                    tab === "all"
                      ? "bg-brand-600 text-white"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  All routes ({routes.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab("mine")}
                  className={`rounded-lg px-3 py-1.5 font-semibold cursor-pointer ${
                    tab === "mine"
                      ? "bg-brand-600 text-white"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  My alert routes ({subscribedCount})
                </button>
              </div>
            )}
          </div>

          <Alert variant="success">{notice}</Alert>
          <Alert variant="error">{error}</Alert>

          {isAdmin && editing && (
            <ScheduleForm
              key={editing.id ?? "new"}
              initial={isEditingExisting ? editing : null}
              title={
                isEditingExisting
                  ? `Edit ${editing.route_name}`
                  : "Add pickup schedule"
              }
              submitLabel={isEditingExisting ? "Save changes" : "Add schedule"}
              onSubmit={isEditingExisting ? handleUpdate : handleCreate}
              onCancel={() => setEditing(null)}
            />
          )}

          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search routes by ward name, day, or truck code..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none sm:max-w-sm"
            />
          </div>

          {loadingRoutes ? (
            <p className="text-xs text-slate-500">Loading pickup routes...</p>
          ) : visibleRoutes.length === 0 ? (
            <Card className="p-6 text-center text-xs text-slate-500">
              No pickup routes found.
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleRoutes.map((schedule) => (
                <ScheduleCard
                  key={schedule.id}
                  schedule={schedule}
                  user={user}
                  onSubscribe={handleSubscribe}
                  onUnsubscribe={handleUnsubscribe}
                  onEdit={(s) => {
                    setNotice("");
                    setError("");
                    setEditing(s);
                  }}
                  onDelete={handleDelete}
                  onUpdated={(updated) => {
                    setRoutes((prev) =>
                      prev.map((r) =>
                        r.id === updated.id ? { ...r, ...updated } : r,
                      ),
                    );
                    setNotice(`Updated guideline PDF for ${updated.route_name}.`);
                  }}
                  onError={(msg) => setError(msg)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Waste sorting guide */}
        <Card className="p-5 sm:p-6">
          <h2 className="text-base font-bold text-slate-900">Waste sorting guide</h2>
          <div className="mt-3">
            <input
              type="search"
              value={sortingQuery}
              onChange={(e) => setSortingQuery(e.target.value)}
              placeholder="Search an item (e.g. banana peel, plastic bottle, cardboard)..."
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
            />
          </div>

          <div className="mt-4 space-y-2.5">
            {sortingMatches.length === 0 ? (
              <p className="text-xs text-slate-500">
                No matching items found. Try &ldquo;banana peel&rdquo;, &ldquo;plastic bottle&rdquo;, or &ldquo;diapers&rdquo;.
              </p>
            ) : (
              sortingMatches.map((item) => (
                <div
                  key={item.item}
                  className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200/70 bg-slate-50 px-4 py-3 text-xs"
                >
                  <span className="rounded-lg bg-brand-50 px-2.5 py-1 font-bold text-brand-700">
                    {item.bin}
                  </span>
                  <span className="text-slate-600">{item.detail}</span>
                </div>
              ))
            )}
          </div>
        </Card>
      </Container>
    </section>
  );
}
