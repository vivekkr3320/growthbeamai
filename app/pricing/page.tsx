import Link from "next/link";
import { Check } from "lucide-react";
import { MarketingFooter } from "@/components/marketing/footer";
import { MarketingHeader } from "@/components/marketing/header";
import { Button } from "@/components/ui/button";
import {
  CREDITS_PER_LEAD,
  FREE_TRIAL_LEADS,
  STARTER_PACK_CREDITS,
  STARTER_PACK_PRICE_INR,
} from "@/lib/constants";
import { isDemoMode } from "@/lib/runtime-config";

const includes = [
  `${FREE_TRIAL_LEADS} free leads on signup`,
  `${STARTER_PACK_CREDITS} credits per starter pack`,
  `~${Math.floor(STARTER_PACK_CREDITS / CREDITS_PER_LEAD)} paid leads per pack`,
  "Smart insight summaries (rule-based)",
  "Phone, website & email enrichment",
  "CSV export with quality & insights",
];

export const metadata = {
  title: "Pricing",
};

export default function PricingPage() {
  const ctaHref = isDemoMode() ? "/dashboard" : "/sign-up";

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950">
      <MarketingHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-lg">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              Pricing
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              Transparent, one-time packs
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              No subscriptions. No hidden tiers. Pay when you need more leads.
            </p>
          </div>

          <div className="mt-12 max-w-md">
            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/20 p-8 shadow-sm shadow-black/30">
              <p className="text-sm font-medium text-zinc-400">Starter pack</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight text-zinc-50">
                ₹{STARTER_PACK_PRICE_INR}
              </p>
              <p className="mt-1 text-sm text-zinc-500">one-time · INR</p>

              <ul className="mt-8 space-y-3 border-t border-zinc-800/80 pt-8">
                {includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-400"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button className="mt-8 w-full" size="lg" asChild>
                <Link href={ctaHref}>Get started</Link>
              </Button>
            </div>
          </div>

          <p className="mt-10 max-w-md text-sm leading-relaxed text-zinc-600">
            Free leads are consumed first. After that, {CREDITS_PER_LEAD} credits
            per successful lead (business name plus phone, website, or email).
          </p>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
