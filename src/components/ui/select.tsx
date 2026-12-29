import * as React from "react";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ hasError = false, className = "", children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={[
          "min-h-11 w-full rounded-lg border bg-ivory-50 px-3 py-2 text-sm text-ink-900 transition-colors",
          hasError
            ? "border-red-700 focus-visible:outline-red-700"
            : "border-ivory-300 hover:border-plum-800/40 focus:border-plum-800",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {children}
      </select>
    );
  },
);

Select.displayName = "Select";
