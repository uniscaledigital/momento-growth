import type { ReactNode } from "react";
import Arrow from "./Arrow";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  light?: boolean;
};

export default function Button({ children, href = "#contact", light = false }: ButtonProps) {
  return (
    <a className={`button ${light ? "button--light" : ""}`} href={href}>
      {children}
      <Arrow />
    </a>
  );
}
