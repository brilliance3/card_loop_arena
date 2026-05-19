import { ButtonHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger" | "gold";
  children: ReactNode;
  fullWidth?: boolean;
}

const VARIANTS: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gradient-to-b from-arena-accent to-violet-700 text-white shadow-glow",
  ghost:
    "bg-arena-panel/70 text-slate-100 border border-slate-600 hover:bg-arena-panel",
  danger: "bg-gradient-to-b from-rose-500 to-red-700 text-white",
  gold: "bg-gradient-to-b from-arena-gold to-amber-600 text-slate-900 font-bold",
};

export default function Button({
  variant = "primary",
  children,
  fullWidth,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.96 }}
      disabled={disabled}
      className={`rounded-2xl px-5 py-3 text-base font-semibold tracking-wide transition active:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  );
}
