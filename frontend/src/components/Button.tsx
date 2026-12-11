import type { ReactNode } from "react";
import Arrow from "./Arrow";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  light?: boolean;
  variant?: "default" | "light" | "outline";
};

export default function Button({
  children,
  href = "#contact",
  light = false,
  variant,
}: ButtonProps) {
  const resolvedVariant = variant ?? (light ? "light" : "default");
  const variantClass =
    resolvedVariant === "light"
      ? "button--light"
      : resolvedVariant === "outline"
        ? "button--outline"
        : "";

  return (
    <a className={`button ${variantClass}`.trim()} href={href}>
      {children}
      <Arrow />
    </a>
  );
}
