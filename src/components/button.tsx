import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const buttonStyles = {
  primary:
    "bg-zinc-950 text-white shadow-sm hover:bg-zinc-800 disabled:bg-zinc-200 disabled:text-zinc-500 disabled:shadow-none",
  secondary:
    "border border-zinc-200 bg-white text-zinc-950 hover:border-zinc-300 hover:bg-zinc-50",
  ghost: "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400";

export function Button({
  children,
  href,
  disabled = false,
  variant = "primary",
  className,
}: ButtonProps) {
  const classes = `${baseStyles} ${buttonStyles[variant]} ${className ?? ""}`;

  if (href) {
    if (disabled) {
      return (
        <span aria-disabled="true" className={classes}>
          {children}
        </span>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" disabled={disabled} className={classes}>
      {children}
    </button>
  );
}