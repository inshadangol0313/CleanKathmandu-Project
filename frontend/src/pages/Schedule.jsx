import { useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";
import { SORTING_ITEMS, WARDS, WEEKLY_SCHEDULES } from "../data/scheduleData";

const wastePillColor = {
  Organic: "text-brand-700 bg-brand-50 border-brand-100",
  Recyclable: "text-sky-700 bg-sky-50 border-sky-200",
  Mixed: "text-slate-700 bg-slate-100 border-slate-200",
  "No pickup": "text-slate-400 bg-slate-50 border-slate-200",
};

export default function Schedule() {
  const { user } = useAuth();
  const [selectedWard, setSelectedWard] = useState(user?.ward ?? 3);
  const [query, setQuery] = useState("banana peel");

  const week = WEEKLY_SCHEDULES[selectedWard] ?? WEEKLY_SCHEDULES[3];
  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? SORTING_ITEMS.filter(
        (s) =>
          s.item.includes(normalized) ||
          s.bin.toLowerCase().includes(normalized) ||
          s.detail.toLowerCase().includes(normalized),
      )
    : SORTING_ITEMS.slice(0, 3);

  return (
    <section className="bg-[#F4F6F9] py-8 sm:py-10">
      <Container className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Weekly pickup schedule
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Choose your ward to see when each waste type is collected.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="schedule-ward" className="text-xs font-semibold text-slate-600">
              Your ward
            </label>
            <select
              id="schedule-ward"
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

        {/* 7-Day Schedule */}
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

        {/* Waste sorting guide */}
        <Card className="p-5 sm:p-6">
          <h2 className="text-base font-bold text-slate-900">Waste sorting guide</h2>
          <div className="mt-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search an item (e.g. banana peel, plastic bottle, cardboard)..."
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
            />
          </div>

          <div className="mt-4 space-y-2.5">
            {matches.length === 0 ? (
              <p className="text-xs text-slate-500">
                No matching items found. Try &ldquo;banana peel&rdquo;, &ldquo;plastic bottle&rdquo;, or &ldquo;diapers&rdquo;.
              </p>
            ) : (
              matches.map((item) => (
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
