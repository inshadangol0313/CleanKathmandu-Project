import { useState } from "react";
import Container from "../components/layout/Container";
import AvatarUploader from "../components/profile/AvatarUploader";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import { updateProfile } from "../api/profile";
import { WARDS } from "../data/scheduleData";
import { useAuth } from "../hooks/useAuth";
import { validateProfile } from "../utils/validators";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    ward: user?.ward ?? 4,
    alertMinutes: user?.alert_minutes ?? 20,
    language: user?.language ?? "en",
  });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "ward" || name === "alertMinutes" ? Number(value) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setNotice("");
    setServerError("");
    const nextErrors = validateProfile(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      const data = await updateProfile(form);
      updateUser(data.user);
      setNotice("Profile and pickup alert preferences saved.");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="bg-[#F4F6F9] py-8 sm:py-10">
      <Container className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            My profile
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Manage your profile picture, ward assignment, and 20-minute arrival alert preferences.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="p-6 lg:col-span-5">
            <AvatarUploader user={user} onUserChange={updateUser} />

            <div className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Email</span>
                <span className="font-semibold text-slate-800">{user?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Role</span>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 font-semibold text-brand-700">
                  {user?.role}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Member since</span>
                <span className="font-medium text-slate-700">
                  {user?.created_at
                    ? new Date(user.created_at).toLocaleDateString()
                    : "—"}
                </span>
              </div>
            </div>
          </Card>

          <Card className="p-6 lg:col-span-7">
            <h2 className="text-base font-bold text-slate-900">
              Account &amp; alert settings
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Keep your ward and phone number current for pickup notifications.
            </p>

            <form onSubmit={handleSave} noValidate className="mt-5 space-y-4">
              <Alert variant="success">{notice}</Alert>
              <Alert variant="error">{serverError}</Alert>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="prof-name"
                  name="name"
                  label="Full name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                />

                <Input
                  id="prof-phone"
                  name="phone"
                  type="tel"
                  label="Phone number"
                  value={form.phone}
                  onChange={handleChange}
                  error={errors.phone}
                />

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-ward" className="text-xs font-semibold text-slate-700">
                    Ward
                  </label>
                  <select
                    id="prof-ward"
                    name="ward"
                    value={form.ward}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                  >
                    {WARDS.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.name} &middot; {w.area}
                      </option>
                    ))}
                  </select>
                  {errors.ward && (
                    <p className="text-xs font-medium text-red-600">{errors.ward}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="prof-alert" className="text-xs font-semibold text-slate-700">
                    Arrival alert lead time
                  </label>
                  <select
                    id="prof-alert"
                    name="alertMinutes"
                    value={form.alertMinutes}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                  >
                    <option value={10}>10 minutes before</option>
                    <option value={15}>15 minutes before</option>
                    <option value={20}>20 minutes before</option>
                    <option value={30}>30 minutes before</option>
                  </select>
                  {errors.alertMinutes && (
                    <p className="text-xs font-medium text-red-600">
                      {errors.alertMinutes}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5 sm:max-w-xs">
                <label htmlFor="prof-lang" className="text-xs font-semibold text-slate-700">
                  Preferred language
                </label>
                <select
                  id="prof-lang"
                  name="language"
                  value={form.language}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                >
                  <option value="en">English</option>
                  <option value="ne">नेपाली</option>
                </select>
              </div>

              <div className="pt-2">
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save profile"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
}
