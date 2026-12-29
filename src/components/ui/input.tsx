import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ hasError = false, className = "", ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={[
          "min-h-11 w-full rounded-lg border bg-ivory-50 px-3.5 py-2 text-sm text-ink-900 placeholder:text-ink-500/75 transition-colors",
          hasError
            ? "border-red-700 focus-visible:outline-red-700"
            : "border-ivory-300 hover:border-plum-800/40 focus:border-plum-800",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
