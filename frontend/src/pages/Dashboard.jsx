import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";
import { getReports } from "../api/reports";
import { WARDS, WEEKLY_SCHEDULES } from "../data/scheduleData";

const badgeClass = {
  Pending: "bg-amber-50 text-amber-700",
  "Under review": "bg-sky-50 text-sky-700",
  Resolved: "bg-brand-50 text-brand-700",
};

export default function Dashboard() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const wardInfo = WARDS.find((w) => w.id === (user?.ward ?? 4)) ?? WARDS[3];
  const week = WEEKLY_SCHEDULES[wardInfo.id] ?? WEEKLY_SCHEDULES[4];
  const todayItem = week.find((d) => d.isToday) ?? week[3];
  const nextItem = week[4];

  useEffect(() => {
    getReports()
      .then((data) => setReports(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-[#F4F6F9] py-8 sm:py-10">
      <Container className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <Avatar user={user} size="md" />
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Good morning, {user?.name?.split(" ")[0] || "Resident"}
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                {wardInfo.area}, {wardInfo.name} &middot; Role: {user?.role} &middot; Member since{" "}
                {user?.created_at
                  ? new Date(user.created_at).toLocaleString()
                  : "—"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium text-slate-500">
              Alert reminder: {user?.alert_minutes ?? 20} min before arrival
            </span>
            <Button as={Link} to="/profile" variant="outline" size="sm">
              Edit Profile
            </Button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Next pickup</span>
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                Today
              </span>
            </div>
            <p className="mt-3 text-2xl font-extrabold text-slate-900">
              {todayItem.time}
            </p>
            <p className="text-xs font-medium text-brand-600">
              {todayItem.waste} waste
            </p>
            <p className="mt-3 text-[11px] text-slate-400">
              Keep food scraps separate. Place your bin at the collection point.
            </p>
          </Card>

          <Card className="border-brand-100 bg-brand-50/60 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-full border-2 border-brand-600 bg-white text-brand-700">
                <span className="text-xs font-extrabold leading-none">16 min</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Your truck is nearby
                </p>
                <p className="text-xs text-brand-700">
                  Pickup alert is on ({user?.alert_minutes ?? 20}-minute reminder)
                </p>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-slate-600">
              20-minute reminder ready before arrival. Time to get your bin ready.
            </p>
          </Card>

          <Card className="p-5">
            <span className="text-xs font-semibold text-slate-500">Coming up next</span>
            <p className="mt-3 text-lg font-bold text-slate-900">
              {nextItem.day}, Oct {nextItem.date} &middot; {nextItem.time}
            </p>
            <p className="text-xs text-slate-500">{nextItem.waste}</p>
            <Link
              to="/schedule"
              className="mt-3 inline-block text-xs font-semibold text-brand-600 hover:underline"
            >
              View full schedule &rarr;
            </Link>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <Card className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-brand-600 uppercase">
                <span className="h-2 w-2 rounded-full bg-brand-600" />
                LIVE &middot; {wardInfo.routeName}
              </span>
              <h2 className="mt-2 text-lg font-bold text-slate-900">
                On the way to your street
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Truck {wardInfo.truckCode} &middot; 2 stops away &middot; Near {wardInfo.area}
              </p>
              <Button as={Link} to="/track" variant="outline" size="sm" className="mt-4">
                Track Truck
              </Button>
            </div>

            <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-slate-50 p-3">
              <svg viewBox="0 0 220 90" className="h-24 w-full">
                <path
                  d="M15 65 Q75 18 135 50 T205 32"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <circle cx="40" cy="48" r="5" fill="#208E77" />
                <circle cx="115" cy="44" r="7" fill="#FFA000" />
                <circle cx="190" cy="36" r="5" fill="#0F172A" />
                <text x="152" y="25" fontSize="9" fill="#0F172A" fontWeight="600">
                  Your stop
                </text>
              </svg>
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-5 lg:col-span-5">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Quick actions</h2>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Button as={Link} to="/report-missed">
                  Report Missed
                </Button>
                <Button as={Link} to="/my-reports" variant="outline">
                  My Reports
                </Button>
              </div>
            </div>

            <Link
              to="/schedule"
              className="mt-4 flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs hover:bg-amber-50"
            >
              <div>
                <p className="font-bold text-slate-900">
                  Not sure what goes in which bin?
                </p>
                <p className="text-[11px] text-amber-800">
                  Open the waste sorting guide &rarr;
                </p>
              </div>
            </Link>
          </Card>
        </div>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent reports</h2>
            <Link
              to="/my-reports"
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              View all reports &rarr;
            </Link>
          </div>

          <div className="mt-4">
            <Alert>{error}</Alert>
            {loading && <p className="text-xs text-slate-500">Loading reports...</p>}
            {!loading && reports.length === 0 && (
              <p className="text-xs text-slate-500">
                No missed pickup reports submitted yet.{" "}
                <Link to="/report-missed" className="font-semibold text-brand-600 hover:underline">
                  Report a missed pickup
                </Link>
                .
              </p>
            )}
            {reports.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-400">
                      <th className="py-2 pr-4">Report / Date</th>
                      <th className="py-2 pr-4">Missed Pickup</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2">Latest Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {reports.slice(0, 5).map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 pr-4">
                          <span className="font-bold text-slate-900">
                            #{r.tracking_code}
                          </span>{" "}
                          <span className="text-slate-400">{r.missed_date}</span>
                        </td>
                        <td className="py-3 pr-4 text-slate-700">
                          {r.waste_type} waste &middot; {r.address} (Ward {r.ward})
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              badgeClass[r.status] ?? badgeClass.Pending
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="py-3 text-slate-500">{r.latest_update}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Card>
      </Container>
    </section>
  );
}
