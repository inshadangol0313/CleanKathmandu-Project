import { createElement } from "react";

const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-xs",
  amber: "bg-[#FFA000] text-slate-900 hover:bg-[#E69000] shadow-xs",
  outline: "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50",
  ghost: "text-slate-700 hover:bg-slate-100 hover:text-brand-600",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-sm",
};

export default function Button({
  as = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  return createElement(
    as,
    {
      className: `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`,
      ...props,
    },
    children,
  );
}
