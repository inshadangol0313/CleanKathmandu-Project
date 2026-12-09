import Card from "../ui/Card";

export default function AuthCard({
  title,
  subtitle,
  footer,
  className = "",
  children,
}) {
  return (
    <Card className={`p-6 sm:p-8 ${className}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>
      {children}
      {footer && (
        <div className="mt-5 text-center text-xs text-slate-500">{footer}</div>
      )}
    </Card>
  );
}
