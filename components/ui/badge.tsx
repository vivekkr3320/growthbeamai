import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
  variant = "default",
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "success" | "warning";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "default" && "bg-violet-500/15 text-violet-300",
        variant === "success" && "bg-emerald-500/15 text-emerald-300",
        variant === "warning" && "bg-amber-500/15 text-amber-300",
        className
      )}
    >
      {children}
    </span>
  );
}
