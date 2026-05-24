import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 text-zinc-100", className)}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-xs font-semibold tracking-tight text-zinc-300">
        GB
      </span>
      <span className="text-sm font-semibold tracking-tight">GrowthBeamAI</span>
    </Link>
  );
}
