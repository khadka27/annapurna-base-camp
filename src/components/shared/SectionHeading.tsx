import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`${
        isCenter ? "text-center mx-auto max-w-[760px]" : "max-w-[760px]"
      } ${className}`}
    >
      {eyebrow && (
        <p
          className={`text-editorial-label mb-3 ${
            isDark ? "text-[#F2B465]" : "text-[#C58A3C]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-section-heading ${
          isDark ? "text-[#F5F7F8]" : "text-[#14242D]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 sm:mt-5 text-base sm:text-lg leading-[1.7] max-w-[65ch] ${
            isCenter ? "mx-auto" : ""
          } ${isDark ? "text-[#B7C5CE]" : "text-[#53616B]"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
