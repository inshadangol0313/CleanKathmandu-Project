import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
  updateUserRole,
} from "../api/users";
import { WARDS } from "../data/scheduleData";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";
import { validateAdminUser, validateAvatarFile } from "../utils/validators";

const ROLE_FILTERS = ["All", "resident", "admin"];

function UserEditorCard({
  initial = null,
  isSelf = false,
  onSave,
  onCancel,
}) {
  const isEditing = Boolean(initial?.id);
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    email: initial?.email ?? "",
    phone: initial?.phone ?? "",
    ward: initial?.ward ?? 4,
    role: initial?.role ?? "resident",
    password: "",
    avatarFile: null,
  });
  const [previewUrl, setPreviewUrl] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "ward" ? Number(value) : value,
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
    const needsResidentAvatar =
      form.role === "resident" && !initial?.avatar_path && !form.avatarFile;

    const nextErrors = validateAdminUser(form, {
      requirePassword: !isEditing,
      requireAvatar: needsResidentAvatar,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        ward: form.ward,
        role: form.role,
        avatarFile: form.avatarFile,
      };
      if (!isEditing) {
        payload.password = form.password;
      }
      await onSave(payload);
    } catch (err) {
      setServerError(err.message || "Could not save user");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            {isEditing ? `Edit user · ${initial.name}` : "Add new user"}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {isEditing
              ? "Update account details, assigned ward, role, or profile picture."
              : "Profile picture is mandatory for residents and optional for administrators."}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
        >
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <Alert variant="error">{serverError}</Alert>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
          <div className="flex items-center gap-3">
            <Avatar user={initial || { name: form.name }} src={previewUrl} size="md" />
            <div>
              <p className="text-xs font-bold text-slate-900">
                Profile picture{" "}
                {form.role === "resident" ? (
                  <span className="text-red-600">* (Required for residents)</span>
                ) : (
                  <span className="font-normal text-slate-500">(Optional for admins)</span>
                )}
              </p>
              <p className="text-[11px] text-slate-500">
                JPEG, PNG, or WebP &middot; Max 2 MB
              </p>
            </div>
          </div>

          <label className="inline-flex cursor-pointer items-center rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
            {form.avatarFile ? "Change photo" : "Upload photo"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarSelect}
              className="hidden"
            />
          </label>
        </div>
        {errors.avatar && (
          <p className="-mt-2 text-xs font-medium text-red-600">{errors.avatar}</p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Input
            id="user-name"
            name="name"
            label="Full name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
            id="user-email"
            name="email"
            type="email"
            label="Email address"
            placeholder="name@example.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />

          <Input
            id="user-phone"
            name="phone"
            type="tel"
            label="Phone number"
            placeholder="+977 9841 000 000"
            value={form.phone}
            onChange={handleChange}
            error={errors.phone}
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="user-ward" className="text-xs font-semibold text-slate-700">
              Ward
            </label>
            <select
              id="user-ward"
              name="ward"
              value={form.ward}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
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
            <label htmlFor="user-role" className="text-xs font-semibold text-slate-700">
              Role
            </label>
            <select
              id="user-role"
              name="role"
              value={form.role}
              disabled={isSelf}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
            >
              <option value="resident">resident</option>
              <option value="admin">admin</option>
            </select>
            {errors.role && (
              <p className="text-xs font-medium text-red-600">{errors.role}</p>
            )}
          </div>

          {!isEditing && (
            <PasswordInput
              id="user-password"
              name="password"
              label="Password"
              placeholder="8+ chars, number & symbol"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />
          )}
        </div>

        <div className="flex flex-wrap justify-end gap-2.5 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting
              ? "Saving..."
              : isEditing
                ? "Save changes"
                : "Create user"}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [editing, setEditing] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getUsers({ search: debouncedSearch.trim(), role: roleFilter })
      .then((data) => {
        if (ignore) return;
        setUsers(data);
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
  }, [debouncedSearch, roleFilter]);

  async function handleCreateUser(payload) {
    const created = await createUser(payload);
    setUsers((prev) => [...prev, created]);
    setEditing(null);
    setNotice(`Created user ${created.name} (${created.role}).`);
    setError("");
  }

  async function handleUpdateUser(payload) {
    const updated = await updateUser(editing.id, payload);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    setEditing(null);
    setNotice(`Updated user ${updated.name}.`);
    setError("");
  }

  async function handleRoleChange(targetUser, role) {
    setNotice("");
    setError("");
    try {
      const updated = await updateUserRole(targetUser.id, role);
      setUsers((prev) =>
        prev.map((u) => (u.id === updated.id ? updated : u)),
      );
      setNotice(`Updated ${updated.name}'s role to ${updated.role}.`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteUser(targetUser) {
    setNotice("");
    setError("");
    try {
      await deleteUser(targetUser.id);
      setUsers((prev) => prev.filter((u) => u.id !== targetUser.id));
      if (editing?.id === targetUser.id) setEditing(null);
      setConfirmDeleteId(null);
      setNotice(`Deleted user ${targetUser.name} (${targetUser.email}).`);
    } catch (err) {
      setError(err.message);
    }
  }

  const isEditingExisting = Boolean(editing?.id);

  return (
    <section className="bg-[#F4F6F9] py-8 sm:py-10">
      <Container className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              User management
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Administrators can create, edit, assign RBAC roles, and delete user accounts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              size="sm"
              onClick={() => {
                setNotice("");
                setError("");
                setEditing({});
              }}
            >
              + Add user
            </Button>
            <Button as={Link} to="/admin/dashboard" variant="outline" size="sm">
              &larr; Back to Admin Dashboard
            </Button>
          </div>
        </div>

        <Alert variant="success">{notice}</Alert>
        <Alert variant="error">{error}</Alert>

        {editing && (
          <UserEditorCard
            key={editing.id ?? "new"}
            initial={isEditingExisting ? editing : null}
            isSelf={editing.id === currentUser?.id}
            onSave={isEditingExisting ? handleUpdateUser : handleCreateUser}
            onCancel={() => setEditing(null)}
          />
        )}

        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or phone..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none sm:max-w-xs"
          />

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">{users.length} users</span>
            {ROLE_FILTERS.map((r) => {
              const active = roleFilter === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoleFilter(r)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        <Card className="p-5">
          {loading ? (
            <p className="text-xs text-slate-500">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="text-xs text-slate-500">No matching users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-400">
                    <th className="py-2.5 pr-4">User</th>
                    <th className="py-2.5 pr-4">Email</th>
                    <th className="py-2.5 pr-4">Phone</th>
                    <th className="py-2.5 pr-4">Ward</th>
                    <th className="py-2.5 pr-4">Role</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => {
                    const isSelf = u.id === currentUser?.id;
                    const confirming = confirmDeleteId === u.id;
                    return (
                      <tr key={u.id}>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2.5">
                            <Avatar user={u} size="sm" />
                            <div>
                              <span className="font-semibold text-slate-900">
                                {u.name}
                              </span>
                              {isSelf && (
                                <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] text-brand-700">
                                  You
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-slate-600">{u.email}</td>
                        <td className="py-3 pr-4 text-slate-500">{u.phone}</td>
                        <td className="py-3 pr-4 text-slate-700">Ward {u.ward}</td>
                        <td className="py-3 pr-4">
                          <select
                            aria-label={`Role for ${u.email}`}
                            value={u.role}
                            disabled={isSelf}
                            onChange={(e) => handleRoleChange(u, e.target.value)}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 disabled:bg-slate-100 disabled:text-slate-400"
                          >
                            <option value="resident">resident</option>
                            <option value="admin">admin</option>
                          </select>
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setNotice("");
                                setError("");
                                setConfirmDeleteId(null);
                                setEditing(u);
                              }}
                            >
                              Edit
                            </Button>

                            {!isSelf &&
                              (confirming ? (
                                <>
                                  <Button
                                    size="sm"
                                    className="bg-red-600 hover:bg-red-700"
                                    onClick={() => handleDeleteUser(u)}
                                  >
                                    Confirm
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setConfirmDeleteId(null)}
                                  >
                                    Cancel
                                  </Button>
                                </>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                  onClick={() => setConfirmDeleteId(u.id)}
                                >
                                  Delete
                                </Button>
                              ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </Container>
    </section>
  );
}
