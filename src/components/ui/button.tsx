import * as React from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-plum-800 text-ivory-50 hover:bg-plum-900 active:bg-plum-950 border border-plum-800 shadow-xs",
  secondary:
    "bg-gold-500 text-plum-950 hover:bg-gold-400 active:bg-gold-600 border border-gold-500 shadow-xs",
  outline:
    "bg-transparent text-plum-800 hover:bg-plum-800/10 border border-plum-800/35 hover:border-plum-800",
  ghost:
    "bg-transparent text-ink-900 hover:bg-ivory-200/80 border border-transparent",
  whatsapp:
    "bg-[#1DAA4E] text-white hover:bg-[#178E41] active:bg-[#127334] border border-[#1DAA4E] shadow-xs",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-11 px-5 py-2.5 text-sm sm:text-base",
  lg: "min-h-12 px-6 py-3 text-base",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
): string {
  return [
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={getButtonClasses(variant, size, className)}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
