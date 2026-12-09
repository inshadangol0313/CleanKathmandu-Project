import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: "By registering or signing in to CleanKathmandu, you agree to follow these Terms and Conditions. CleanKathmandu is a smart waste collection tracking, pickup alert, and missed collection reporting platform designed for Kathmandu residents.",
  },
  {
    id: "accounts",
    title: "2. Resident Accounts & Ward Selection",
    body: "Residents must provide accurate contact details (full name, email address, phone number) and select the correct Kathmandu Ward (currently Wards 1–6) so pickup schedules, 20-minute arrival reminders, and missed pickup follow-ups reach the right household.",
  },
  {
    id: "alerts",
    title: "3. Pickup Schedules, Alerts & Tracking",
    body: "Estimated arrival times, route maps, and 20-minute pickup alerts are provided to help households prepare segregated organic, recyclable, and residual waste bins on time. Route times may vary due to traffic, weather, or municipal operations.",
  },
  {
    id: "reports",
    title: "4. Missed Pickup Reporting",
    body: "When reporting a missed pickup, please submit truthful address landmarks, waste types, descriptions, and optional photos relevant only to waste collection. Misuse, spam reports, or inappropriate images may result in report removal or account suspension.",
  },
  {
    id: "privacy",
    title: "5. Privacy & Security Policy",
    body: "Passwords are stored using salted cryptographic hashing, and active sessions use HTTP-only authentication cookies. Your phone number and ward selection are used solely for pickup alerts, report tracking updates, and ward administration.",
  },
];

export default function Terms() {
  return (
    <section className="bg-[#F4F6F9] py-12">
      <Container className="max-w-4xl">
        <Card className="p-6 sm:p-10">
          <div className="border-b border-slate-200 pb-6">
            <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold tracking-wider text-brand-600 uppercase">
              Legal &amp; Community Guidelines
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              Terms and Conditions
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Effective October 2026 &middot; CleanKathmandu Platform (Kathmandu Wards 1–6)
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {sections.map((sec) => (
              <div key={sec.id} id={sec.id}>
                <h2 className="text-base font-bold text-slate-900">{sec.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <p className="text-xs text-slate-500">
              Questions? Contact your ward office or CleanKathmandu support.
            </p>
            <div className="flex items-center gap-3">
              <Button as={Link} to="/" variant="outline">
                Back to Home
              </Button>
              <Button as={Link} to="/register">
                Create Account
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
