import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "indigo" | "ghost" | "danger";
type Size = "xs" | "sm" | "md" | "lg" | "xl";

const VARIANT: Record<Variant, string> = {
  primary: "btn-primary",
  accent: "btn-accent",
  indigo: "btn-indigo",
  ghost: "btn-ghost",
  danger: "btn-danger",
};

const SIZE: Partial<Record<Size, string>> = {
  xs: "btn-xs",
  sm: "btn-sm",
  lg: "btn-lg",
  xl: "btn-xl",
  // md = tamanho base de .btn (sem classe extra)
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

/** Botão base do design-system (classes .btn / .btn-<variant> de globals.css). */
export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn("btn", VARIANT[variant], SIZE[size], className)}
      {...props}
    />
  );
}

export default Button;
