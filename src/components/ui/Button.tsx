"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { forwardRef, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-medium tracking-wide uppercase transition-all duration-500 ease-out-expo select-none disabled:opacity-40 disabled:cursor-not-allowed";

    const variants = {
      primary: "bg-white text-base hover:bg-white/90",
      secondary: "bg-elevated text-accent hover:bg-white/10 border border-subtle",
      ghost: "bg-transparent text-accent hover:bg-white/5",
      outline:
        "bg-transparent text-accent border border-accent/30 hover:border-accent hover:bg-white/5",
    };

    const sizes = {
      sm: "text-label px-4 py-2.5 gap-2",
      md: "text-label px-6 py-3.5 gap-2.5",
      lg: "text-label px-8 py-4 gap-3",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        type={props.type}
        onClick={props.onClick}
        form={props.form}
        formAction={props.formAction}
        formNoValidate={props.formNoValidate}
        formTarget={props.formTarget}
        name={props.name}
        value={props.value}
        autoFocus={props.autoFocus}
        tabIndex={props.tabIndex}
        aria-describedby={props["aria-describedby"]}
        aria-disabled={props["aria-disabled"]}
        aria-label={props["aria-label"]}
        aria-labelledby={props["aria-labelledby"]}
      >
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          </span>
        )}
        <span className={cn(isLoading && "invisible")}>{children}</span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export default Button;