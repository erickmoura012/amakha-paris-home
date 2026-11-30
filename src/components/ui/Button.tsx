import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";

const base = "flex h-12 items-center justify-center rounded px-6 text-sm font-semibold uppercase transition-[filter,background-color] duration-(--duration-fast)";
const variants: Record<Variant, string> = {
  primary: "bg-yellow text-black hover:brightness-95",
  ghost: "bg-gray-200 hover:bg-gray-350",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; href?: undefined };
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; href: string };

/** Botão amarelo (ação principal) ou cinza (secundária); vira link quando recebe href. */
export function Button({ variant = "primary", className, ...props }: ButtonProps | LinkProps) {
  const classes = cn(base, variants[variant], className);
  if ("href" in props && props.href) return <a className={classes} {...(props as LinkProps)} />;
  return <button type="button" className={classes} {...(props as ButtonProps)} />;
}
