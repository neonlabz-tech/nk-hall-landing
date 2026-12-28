import * as React from "react";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ hasError = false, className = "", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={[
          "w-full rounded-lg border bg-ivory-50 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-500/75 transition-colors",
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

Textarea.displayName = "Textarea";
