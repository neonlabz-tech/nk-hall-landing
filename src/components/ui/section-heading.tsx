import * as React from "react";

export interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  heading,
  subtitle,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "mx-auto text-center" : "text-left";
  const headingColor = tone === "dark" ? "text-ivory-50" : "text-plum-900";
  const subtitleColor = tone === "dark" ? "text-ivory-200/85" : "text-ink-700";

  return (
    <div className={`max-w-3xl ${alignClasses}`}>
      <h2 className={`font-display text-[clamp(1.5rem,2.4vw,2.4rem)] font-bold ${headingColor}`}>
        {heading}
      </h2>
      {subtitle ? (
        <p className={`mt-3 text-[clamp(0.95rem,1.1vw,1.125rem)] ${subtitleColor}`}>{subtitle}</p>
      ) : null}
    </div>
  );
}
