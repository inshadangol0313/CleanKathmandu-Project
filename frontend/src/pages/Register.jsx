import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import { useAuth } from "../hooks/useAuth";
import {
  getPasswordStrength,
  validateAvatarFile,
  validateRegister,
} from "../utils/validators";

const WARDS = [
  { id: 1, label: "Ward 1", area: "Naxal / Durbar Marg" },
  { id: 2, label: "Ward 2", area: "Lazimpat" },
  { id: 3, label: "Ward 3", area: "Maharajgunj" },
  { id: 4, label: "Ward 4", area: "Baluwatar" },
  { id: 5, label: "Ward 5", area: "Handigaun" },
  { id: 6, label: "Ward 6", area: "Boudha" },
];

const infoHighlights = [
  {
    title: "Your schedule, at a glance",
    description: "Pickup details tailored to your ward.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: "A heads-up before every pickup",
    description: "Get a 20-minute arrival reminder.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
  {
    title: "A voice for your neighborhood",
    description: "Report a missed stop and track updates.",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    ward: 4,
    password: "",
    confirmPassword: "",
    agreed: true,
    avatarFile: null,
  });
  const [previewUrl, setPreviewUrl] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const strength = getPasswordStrength(form.password);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : name === "ward" ? Number(value) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleAvatarSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const err = validateAvatarFile(file);
    if (err) {
      setErrors((prev) => ({ ...prev, avatar: err }));
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setErrors((prev) => ({ ...prev, avatar: undefined }));
    setForm((prev) => ({ ...prev, avatarFile: file }));
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = new FormData();
    payload.append("name", form.name.trim());
    payload.append("email", form.email.trim());
    payload.append("phone", form.phone.trim());
    payload.append("ward", String(form.ward));
    payload.append("password", form.password);
    payload.append("confirmPassword", form.confirmPassword);
    payload.append("avatar", form.avatarFile);

    setSubmitting(true);
    try {
      await register(payload);
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      setServerError(err.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="bg-[#F4F6F9] py-10 sm:py-12">
      <Container className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold tracking-wider text-brand-600 uppercase">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            YOUR CITY. YOUR COMMUNITY.
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl leading-tight">
            One account.{" "}
            <span className="text-brand-600">A cleaner neighborhood.</span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            Join your ward&apos;s collection route and make your daily waste
            routine a little simpler.
          </p>

          <div className="mt-7 space-y-5">
            {infoHighlights.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500">
                  {item.icon}
                </div>
                <div>
                  <h2 className="text-xs font-bold text-slate-900">{item.title}</h2>
                  <p className="mt-0.5 text-xs text-slate-500">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50 p-4">
            <p className="text-xs font-bold text-slate-900">
              Starting with Kathmandu Wards 1–6
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Choose the ward where you live to receive the right route and
              pickup alerts.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AuthCard
            title="Create your account"
            subtitle="A few details to connect you with your ward's pickup service."
            footer={
              <>
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-brand-600 hover:underline">
                  Log in
                </Link>
              </>
            }
          >
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <Alert variant="error">{serverError}</Alert>

              {/* Mandatory Resident Profile Picture */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="flex items-center gap-3.5">
                  <Avatar
                    user={{ name: form.name || "New Resident" }}
                    src={previewUrl}
                    size="md"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Profile picture <span className="text-red-600">*</span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Mandatory for residents &middot; JPEG, PNG, or WebP (max 2 MB)
                    </p>
                    {form.avatarFile && (
                      <p className="mt-0.5 text-[11px] font-medium text-brand-700">
                        Selected: {form.avatarFile.name}
                      </p>
                    )}
                  </div>
                </div>

                <label className="inline-flex cursor-pointer items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                  Upload photo
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleAvatarSelect}
                    className="hidden"
                  />
                </label>
              </div>
              {errors.avatar && (
                <p className="-mt-2 text-xs font-medium text-red-600">
                  {errors.avatar}
                </p>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="name"
                  name="name"
                  label="Full name"
                  placeholder="Ryu Tamang"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                />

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
              </div>

              <div className="grid items-start gap-4 sm:grid-cols-2">
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  label="Phone number"
                  placeholder="+977 9841 234 567"
                  autoComplete="tel"
                  helper="Used for pickup notifications and report follow-ups."
                  value={form.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  rightIcon={
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  }
                />

                <div className="flex flex-col gap-2">
                  <label htmlFor="ward" className="text-xs font-semibold text-slate-700">
                    Ward
                  </label>
                  <select
                    id="ward"
                    name="ward"
                    value={form.ward}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                  >
                    {WARDS.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.label} &middot; {w.area}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-3 gap-1.5">
                    {WARDS.map((w) => {
                      const active = form.ward === w.id;
                      return (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, ward: w.id }))}
                          className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? "border-brand-600 bg-brand-50 text-brand-700"
                              : "border-slate-200 bg-slate-50/70 text-slate-500 hover:bg-slate-100"
                          }`}
                        >
                          {w.label}
                          {active ? " ✓" : ""}
                        </button>
                      );
                    })}
                  </div>
                  {errors.ward && (
                    <p className="text-xs font-medium text-red-600">{errors.ward}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <PasswordInput
                    id="password"
                    name="password"
                    label="Password"
                    placeholder="••••••••••••"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                  />
                  <div className="mt-1 grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className={`h-1 rounded-full transition-colors ${
                          strength.score >= bar ? "bg-brand-600" : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-400">{strength.label}</p>
                </div>

                <PasswordInput
                  id="confirmPassword"
                  name="confirmPassword"
                  label="Confirm password"
                  placeholder="••••••••••••"
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                />
              </div>

              <div>
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreed"
                    checked={form.agreed}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-slate-300 accent-brand-600 cursor-pointer"
                  />
                  <span>
                    I agree to the{" "}
                    <Link to="/terms" className="font-semibold text-brand-600 hover:underline">
                      Terms of Service and Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.agreed && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.agreed}</p>
                )}
              </div>

              <Button type="submit" size="lg" disabled={submitting} className="w-full">
                <span>&rarr;</span>
                <span>{submitting ? "Creating Account..." : "Create Account"}</span>
              </Button>
            </form>
          </AuthCard>
        </div>
      </Container>
    </section>
  );
}
