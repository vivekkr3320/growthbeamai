import Link from "next/link";
import { Logo } from "@/components/marketing/logo";

export function MarketingFooter() {
  return (
    <footer className="border-t border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">
              Operational lead discovery for local outreach. No CRM. No agents.
              Just results.
            </p>
          </div>
          <div className="flex gap-12 text-sm">
            <div>
              <p className="font-medium text-zinc-400">Product</p>
              <ul className="mt-3 space-y-2 text-zinc-500">
                <li>
                  <Link href="/dashboard" className="hover:text-zinc-300">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-zinc-300">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-zinc-400">Account</p>
              <ul className="mt-3 space-y-2 text-zinc-500">
                <li>
                  <Link href="/sign-in" className="hover:text-zinc-300">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link href="/sign-up" className="hover:text-zinc-300">
                    Sign up
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-zinc-800/80 pt-8 text-xs text-zinc-600">
          © {new Date().getFullYear()} GrowthBeamAI. Google Places data subject
          to Google terms.
        </p>
      </div>
    </footer>
  );
}
