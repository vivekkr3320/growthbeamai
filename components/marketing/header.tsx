import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/marketing/logo";
import { isDemoMode } from "@/lib/runtime-config";
import { MarketingHeaderClerk } from "@/components/marketing/header-clerk";

export function MarketingHeader() {
  if (isDemoMode()) {
    return (
      <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-zinc-500 md:flex">
            <Link href="/#workflow" className="transition-colors hover:text-zinc-300">
              How it works
            </Link>
            <Link href="/pricing" className="transition-colors hover:text-zinc-300">
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="hidden text-sm text-zinc-500 transition-colors hover:text-zinc-300 sm:inline"
            >
              Sign in
            </Link>
            <Button size="sm" asChild>
              <Link href="/dashboard">Open dashboard</Link>
            </Button>
          </div>
        </div>
      </header>
    );
  }

  return <MarketingHeaderClerk />;
}
