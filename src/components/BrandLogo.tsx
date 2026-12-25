import React from "react";

export function BrandLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const fontSize = size === "sm" ? 18 : size === "lg" ? 26 : 21;
  const ringSize = size === "sm" ? 17 : size === "lg" ? 24 : 20;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontWeight: 800,
        fontSize,
        letterSpacing: "-0.03em",
        lineHeight: 1,
        userSelect: "none",
      }}
    >
      <span style={{ color: "var(--primary-bright)" }}>SE</span>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 1px",
        }}
        aria-hidden="true"
      >
        <svg width={ringSize} height={ringSize} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.2" stroke="#7C3AED" strokeWidth="3.2" />
          <path
            d="M7.5 14.5L11.2 10.8L13.5 13L18.2 7.8"
            stroke="#FBBF24"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.8 7.6H18.4V11.2"
            stroke="#FBBF24"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span style={{ color: "var(--text-primary)" }}>Express.ai</span>
    </span>
  );
}
