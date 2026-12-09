import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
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
