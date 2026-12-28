import * as React from "react";

export interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  heading,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-3xl ${alignClasses}`}>
      <h2 className="font-display text-[clamp(1.5rem,2.4vw,2.4rem)] font-bold text-plum-900">
        {heading}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-[clamp(0.95rem,1.1vw,1.125rem)] text-ink-700">{subtitle}</p>
      ) : null}
    </div>
  );
}
