import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-white/10 text-white",
    success: "bg-green-500/15 text-green-400",
    warning: "bg-yellow-500/15 text-yellow-400",
    danger: "bg-red-500/15 text-red-400",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-label rounded-none",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}