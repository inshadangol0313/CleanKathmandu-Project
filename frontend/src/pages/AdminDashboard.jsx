import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import {
  deleteReport,
  getReports,
  getReportStats,
  updateReportStatus,
} from "../api/reports";
import { WARDS } from "../data/scheduleData";

const STATUSES = ["Pending", "Under review", "Resolved"];

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    under_review: 0,
    resolved: 0,
    byWard: [],
  });
  const [wardFilter, setWardFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    Promise.all([
      getReports({ ward: wardFilter, status: statusFilter }),
      getReportStats(),
    ])
      .then(([reportsData, statsData]) => {
        if (ignore) return;
        setReports(reportsData);
        setStats(statsData);
        setError("");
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
  }, [wardFilter, statusFilter]);

  async function handleStatusChange(reportId, status) {
    setNotice("");
    setError("");
    try {
      const updated = await updateReportStatus(reportId, { status });
      setReports((prev) =>
        prev.map((r) => (r.id === updated.id ? updated : r)),
      );
      const statsData = await getReportStats();
      setStats(statsData);
      setNotice(`Updated ${updated.tracking_code} to ${status}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(report) {
    setNotice("");
    setError("");
    try {
      await deleteReport(report.id);
      setReports((prev) => prev.filter((r) => r.id !== report.id));
      const statsData = await getReportStats();
      setStats(statsData);
      setNotice(`Deleted ${report.tracking_code}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  function exportCsv() {
    const header = ["ID", "Ward", "Reporter", "WasteType", "Date", "Status", "Address"];
    const rows = reports.map((r) => [
      r.tracking_code,
      `Ward ${r.ward}`,
      r.reporter_name,
      r.waste_type,
      r.missed_date,
      r.status,
      `"${String(r.address).replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cleankathmandu-reports.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const maxWardCount = Math.max(1, ...stats.byWard.map((w) => w.count));

  return (
    <section className="bg-[#F4F6F9] py-8 sm:py-10">
      <Container className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-brand-600 uppercase">
              Administration &gt; Overview
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Administrator dashboard
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Missed pickups across all wards (RBAC Admin View)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button as={Link} to="/admin/users" variant="outline" size="sm">
              Manage Users
            </Button>
            <Button size="sm" onClick={exportCsv}>
              Export CSV
            </Button>
          </div>
        </div>

        <Alert variant="success">{notice}</Alert>
        <Alert variant="error">{error}</Alert>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-5">
            <p className="text-xs font-semibold text-slate-500">Total reports</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">{stats.total}</p>
            <p className="mt-1 text-[11px] text-slate-400">Across all wards</p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-semibold text-slate-500">Pending</p>
            <p className="mt-2 text-3xl font-extrabold text-amber-600">{stats.pending}</p>
            <p className="mt-1 text-[11px] text-slate-400">Awaiting assignment</p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-semibold text-slate-500">Under review</p>
            <p className="mt-2 text-3xl font-extrabold text-sky-600">{stats.under_review}</p>
            <p className="mt-1 text-[11px] text-slate-400">Being investigated</p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-semibold text-slate-500">Resolved</p>
            <p className="mt-2 text-3xl font-extrabold text-brand-600">{stats.resolved}</p>
            <p className="mt-1 text-[11px] text-slate-400">Follow-up completed</p>
          </Card>
        </div>

        {/* Charts row */}
        <div className="grid gap-4 lg:grid-cols-12">
          <Card className="p-5 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Missed pickups by ward
                </h2>
                <p className="text-[11px] text-slate-400">
                  Missed pickup events &middot; All wards
                </p>
              </div>
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                {stats.total} events
              </span>
            </div>

            <div className="mt-6 flex h-40 items-end justify-between gap-4 border-b border-slate-200 px-2 pb-2">
              {stats.byWard.map((w) => {
                const heightPct = Math.max(8, Math.round((w.count / maxWardCount) * 100));
                return (
                  <div key={w.ward} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-600">
                      {w.count}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full max-w-10 rounded-t-lg bg-brand-600 transition-all"
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex justify-between px-2 text-center text-[11px] font-semibold text-slate-500">
              {stats.byWard.map((w) => (
                <span key={w.ward} className="flex-1">
                  {w.label}
                </span>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-5 lg:col-span-5">
            <div>
              <h2 className="text-sm font-bold text-slate-900">By status</h2>
              <p className="text-[11px] text-slate-400">Current report distribution</p>
            </div>

            <div className="my-5 space-y-3">
              {[
                { label: "Pending", count: stats.pending, color: "bg-amber-500" },
                { label: "Under review", count: stats.under_review, color: "bg-sky-500" },
                { label: "Resolved", count: stats.resolved, color: "bg-brand-600" },
              ].map((row) => {
                const pct = stats.total ? Math.round((row.count / stats.total) * 100) : 0;
                return (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-slate-700">{row.label}</span>
                      <span className="text-slate-500">
                        {row.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full rounded-full ${row.color}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Manage Reports Table */}
        <Card className="p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900">Manage reports</h2>
              <p className="text-[11px] text-slate-400">
                {reports.length} reports shown
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={wardFilter}
                onChange={(e) => setWardFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700"
              >
                <option value="">All wards</option>
                {WARDS.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700"
              >
                <option value="All">All statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            {loading ? (
              <p className="text-xs text-slate-500">Loading reports...</p>
            ) : reports.length === 0 ? (
              <p className="text-xs text-slate-500">No matching reports.</p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-400">
                    <th className="py-2.5 pr-4">ID</th>
                    <th className="py-2.5 pr-4">Ward &amp; Address</th>
                    <th className="py-2.5 pr-4">Waste type</th>
                    <th className="py-2.5 pr-4">Date</th>
                    <th className="py-2.5 pr-4">Status</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reports.map((r) => (
                    <tr key={r.id}>
                      <td className="py-3 pr-4 font-bold text-slate-900">
                        {r.tracking_code}
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-slate-800">Ward {r.ward}</p>
                        <p className="text-[11px] text-slate-500">{r.address}</p>
                      </td>
                      <td className="py-3 pr-4 text-slate-700">{r.waste_type}</td>
                      <td className="py-3 pr-4 text-slate-500">{r.missed_date}</td>
                      <td className="py-3 pr-4">
                        <select
                          aria-label={`Status for ${r.tracking_code}`}
                          value={r.status}
                          onChange={(e) => handleStatusChange(r.id, e.target.value)}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 focus:border-brand-600 focus:outline-none"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                          onClick={() => handleDelete(r)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Card>
      </Container>
    </section>
  );
}
