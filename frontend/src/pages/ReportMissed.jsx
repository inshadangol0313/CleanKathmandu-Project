import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import ReportForm from "../components/reports/ReportForm";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { createReport } from "../api/reports";

export default function ReportMissed() {
  const { user } = useAuth();
  const [createdReport, setCreatedReport] = useState(null);

  async function handleCreate(form) {
    const report = await createReport(form);
    setCreatedReport(report);
  }

  return (
    <section className="bg-[#F4F6F9] py-10">
      <Container className="max-w-2xl space-y-5">
        {createdReport && (
          <Alert variant="success">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span>
                Report <strong>{createdReport.tracking_code}</strong> submitted for
                Ward {createdReport.ward}!
              </span>
              <Button as={Link} to="/my-reports" size="sm">
                View My Reports &rarr;
              </Button>
            </div>
          </Alert>
        )}

        <ReportForm
          defaultName={user?.name || ""}
          defaultWard={user?.ward || 4}
          onSubmit={handleCreate}
        />
      </Container>
    </section>
  );
}
