import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import ReportCard from "../components/reports/ReportCard";
import ReportForm from "../components/reports/ReportForm";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { deleteReport, getReports, updateReport } from "../api/reports";

const FILTERS = ["All", "Pending", "Under review", "Resolved"];

export default function MyReports() {
  const { user, isAdmin } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getReports({ status: statusFilter, search: debouncedSearch.trim() })
      .then((data) => {
        if (ignore) return;
        setReports(data);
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
  }, [statusFilter, debouncedSearch]);

  async function handleUpdate(form) {
    const updated = await updateReport(editing.id, form);
    setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    setEditing(null);
    setNotice(`Report ${updated.tracking_code} updated.`);
  }

  async function handleDelete(report) {
    setNotice("");
    setError("");
    try {
      await deleteReport(report.id);
      setReports((prev) => prev.filter((r) => r.id !== report.id));
      setNotice(`Report ${report.tracking_code} deleted.`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="bg-[#F4F6F9] py-8 sm:py-10">
      <Container className="max-w-5xl space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              My reports
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {isAdmin
                ? "Viewing all ward reports (Administrator access)."
                : "Track every missed pickup report you have submitted. Pending reports can be edited or deleted."}
            </p>
          </div>
          <Button as={Link} to="/report-missed">
            + New Report
          </Button>
        </div>

        <Alert variant="success">{notice}</Alert>
        <Alert variant="error">{error}</Alert>

        {editing && (
          <ReportForm
            key={editing.id}
            initial={editing}
            defaultName={user?.name || ""}
            defaultWard={editing.ward}
            title={`Edit report ${editing.tracking_code}`}
            subtitle="Update details before your ward team begins review."
            submitLabel="Save changes"
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        )}

        {/* Search & Filter bar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ID, address or ward..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none sm:max-w-xs"
          />

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((f) => {
              const active = statusFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStatusFilter(f)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reports list */}
        {loading && <p className="text-xs text-slate-500">Loading reports...</p>}
        {!loading && reports.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm font-semibold text-slate-800">
              No reports found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Submit a missed pickup report to track its status here.
            </p>
            <Button as={Link} to="/report-missed" size="sm" className="mt-4">
              Report Missed Pickup
            </Button>
          </div>
        )}

        <div className="space-y-3">
          {reports.map((report) => {
            const canModify = isAdmin || report.status === "Pending";
            return (
              <ReportCard
                key={report.id}
                report={report}
                canEdit={canModify}
                canDelete={canModify}
                onEdit={(r) => {
                  setNotice("");
                  setEditing(r);
                }}
                onDelete={handleDelete}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
