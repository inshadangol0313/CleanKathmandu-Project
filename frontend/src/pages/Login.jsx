import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import loginIllustration from "../assets/login-kathmandu.png";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: true,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setInfoMessage("");
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const loggedInUser = await login({
        email: form.email.trim(),
        password: form.password,
        rememberMe: form.rememberMe,
      });
      const fallback =
        loggedInUser?.role === "admin" ? "/admin/dashboard" : "/dashboard";
      navigate(location.state?.from?.pathname || fallback, { replace: true });
    } catch (err) {
      setServerError(err.message || "Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-12">
      <div className="flex flex-col justify-between bg-brand-700 px-6 py-10 text-white sm:px-12 lg:col-span-6 lg:py-12 xl:px-16">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider text-brand-100 uppercase">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <span>SMALL ACTIONS. A CLEANER KATHMANDU.</span>
          </div>

          <h1 className="mt-4 max-w-md text-3xl font-extrabold tracking-tight sm:text-4xl leading-tight">
            Cleaner streets start with you
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-100/90">
            A little preparation makes a big difference. Stay connected to your
            ward and keep your neighborhood clean.
          </p>

          <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 shadow-md">
            <img
              src={loginIllustration}
              alt="CleanKathmandu resident sorting bins and municipal collection truck"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-7 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
              <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
              <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-bold text-white">
              Better habits. Better neighborhoods.
            </p>
            <p className="text-xs text-brand-100/85">
              Your pickup alerts are one simple step toward a cleaner city.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center bg-[#F4F6F9] px-4 py-10 sm:px-8 lg:col-span-6">
        <div className="w-full max-w-md">
          <AuthCard
            title="Welcome back"
            subtitle="Log in to see your next pickup and neighborhood updates."
            footer={
              <>
                New to CleanKathmandu?{" "}
                <Link to="/register" className="font-semibold text-brand-600 hover:underline">
                  Register
                </Link>
              </>
            }
          >
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {location.state?.registered && (
                <Alert variant="success">
                  Account created! You can log in now.
                </Alert>
              )}
              {infoMessage && <Alert variant="info">{infoMessage}</Alert>}
              <Alert variant="error">{serverError}</Alert>

              <Input
                id="email"
                name="email"
                type="email"
                label="Email address"
                placeholder="ryu.tamang@gmail.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                rightIcon={
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                }
              />

              <PasswordInput
                id="password"
                name="password"
                label="Password"
                placeholder="••••••••••••"
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                error={errors.password}
              />

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={form.rememberMe}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-slate-300 accent-brand-600 cursor-pointer"
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setInfoMessage(
                      "Password reset will be available via your ward support email.",
                    )
                  }
                  className="font-medium text-brand-600 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                variant="amber"
                size="lg"
                disabled={submitting}
                className="mt-1 w-full"
              >
                {submitting ? "Logging in..." : "Login"}
              </Button>
            </form>
          </AuthCard>

          <div className="mt-5 flex flex-col items-center gap-2 text-center text-[11px] text-slate-400">
            <p className="inline-flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Your details are private and securely stored.</span>
            </p>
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
          </div>
        </div>
      </div>
    </section>
  );
}
