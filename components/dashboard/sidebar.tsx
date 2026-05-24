"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  LayoutDashboard,
  Search,
  Table2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DashboardSidebarClerk } from "@/components/dashboard/sidebar-clerk";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/search", label: "Search", icon: Search },
  { href: "/dashboard/results", label: "Results", icon: Table2 },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
];

export function DashboardSidebar({ demo = false }: { demo?: boolean }) {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col border-b border-zinc-800 bg-zinc-950 lg:w-64 lg:border-b-0 lg:border-r lg:min-h-screen">
      <div className="flex h-16 items-center gap-2 border-b border-zinc-800 px-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-xs font-semibold text-zinc-400">
          GB
        </span>
        <span className="text-sm font-semibold tracking-tight text-zinc-50">
          GrowthBeamAI
        </span>
      </div>
      <nav className="flex flex-1 flex-row gap-1 overflow-x-auto p-2 lg:flex-col">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap",
                active
                  ? "bg-violet-500/15 text-violet-300"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="hidden border-t border-zinc-800 p-4 lg:block">
        {demo ? (
          <p className="text-xs text-zinc-500">demo@localhost</p>
        ) : (
          <DashboardSidebarClerk />
        )}
      </div>
    </aside>
  );
}
