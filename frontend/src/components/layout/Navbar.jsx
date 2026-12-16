import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

const guestNav = {
  en: [
    { label: "Schedule", to: "/schedule" },
    { label: "Track Truck", to: "/track" },
    { label: "Report Missed", to: "/report-missed" },
    { label: "My Reports", to: "/my-reports" },
  ],
  ne: [
    { label: "तालिका", to: "/schedule" },
    { label: "गाडी ट्र्याक", to: "/track" },
    { label: "गुनासो", to: "/report-missed" },
    { label: "मेरो रिपोर्ट", to: "/my-reports" },
  ],
};

export default function Navbar({ lang = "en", onLangChange }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();

  const links = user
    ? [
        ...(isAdmin
          ? [
              { label: "Admin Dashboard", to: "/admin/dashboard" },
              { label: "Users", to: "/admin/users" },
            ]
          : [{ label: "Dashboard", to: "/dashboard" }]),
        ...(guestNav[lang] ?? guestNav.en),
      ]
    : guestNav[lang] ?? guestNav.en;

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white shadow-xs">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
              <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m14 16-3 3 3 3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8.293 13.596 7.196 9.5 3.1 10.598" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m13.378 9.633 4.096 1.098 1.097-4.096" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            CleanKathmandu
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-xs font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-brand-600"
                    : "text-slate-600 hover:text-brand-600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => onLangChange?.("en")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLangChange?.("ne")}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                lang === "ne"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              नेपाली
            </button>
          </div>

          {user ? (
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                {user.name.split(" ")[0]} &middot; {user.role}
              </span>
              <Button size="sm" variant="outline" onClick={handleLogout}>
                Log out
              </Button>
            </div>
          ) : (
            pathname !== "/login" && (
              <Link
                to="/login"
                className="text-xs font-semibold text-slate-800 hover:text-brand-600"
              >
                {lang === "ne" ? "लग इन" : "Log in"}
              </Link>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 lg:hidden cursor-pointer"
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <Container className="flex flex-col gap-1.5 py-3">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-3">
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => onLangChange?.("en")}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    lang === "en" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onLangChange?.("ne")}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    lang === "ne" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                  }`}
                >
                  नेपाली
                </button>
              </div>

              {user ? (
                <Button size="sm" variant="outline" onClick={handleLogout}>
                  Log out
                </Button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold text-brand-600"
                >
                  {lang === "ne" ? "लग इन" : "Log in"}
                </Link>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
