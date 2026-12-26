import { Link, useLocation } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  const { pathname } = useLocation();

  if (pathname === "/track") {
    return (
      <footer className="border-t border-slate-200/80 bg-white py-4">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p className="inline-flex items-center gap-2 font-medium text-slate-600">
            <svg className="h-4 w-4 text-brand-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 21h18" />
              <path d="M5 21V7l8-4v18" />
              <path d="M19 21V11l-6-4" />
            </svg>
            <span>
              Kathmandu Metropolitan City (KMC) &bull; Environment &amp; Waste Management Department
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
            <span>Helpline: 1660-01-00003</span>
            <span>&bull;</span>
            <Link to="/terms#privacy" className="hover:text-slate-800">
              Privacy &amp; Citizen Charter
            </Link>
            <span>&bull;</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-brand-700">
              <span className="h-2 w-2 rounded-full bg-brand-600" />
              Field Dispatch Active
            </span>
          </div>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="border-t border-slate-200/80 bg-[#F4F6F9] py-5">
      <Container className="flex flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
        <p>&copy; 2026 CleanKathmandu &middot; A cleaner city, together.</p>
        <div className="flex items-center gap-3">
          <a href="/#how" className="hover:text-slate-600">
            Help center
          </a>
          <span>&middot;</span>
          <Link to="/terms#privacy" className="hover:text-slate-600">
            Privacy
          </Link>
          <span>&middot;</span>
          <Link to="/terms" className="hover:text-slate-600">
            Terms
          </Link>
        </div>
      </Container>
    </footer>
  );
}
