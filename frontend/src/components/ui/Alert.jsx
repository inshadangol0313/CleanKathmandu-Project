const styles = {
  error: "border-red-200 bg-red-50 text-red-700",
  success: "border-brand-100 bg-brand-50 text-brand-700",
  info: "border-slate-200 bg-slate-50 text-slate-700",
};

export default function Alert({
  variant,
  type = "error",
  className = "",
  children,
}) {
  if (!children) return null;
  const resolved = variant ?? type;
  return (
    <div
      role="alert"
      className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium ${styles[resolved] ?? styles.info} ${className}`}
    >
      {children}
    </div>
  );
}
