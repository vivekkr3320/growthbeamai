import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { CREDITS_PER_LEAD } from "@/lib/constants";

export function CreditsDisplay({
  credits,
  freeLeadsRemaining,
}: {
  credits: number;
  freeLeadsRemaining: number;
}) {
  const paidLeadCapacity = Math.floor(credits / CREDITS_PER_LEAD);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card className="border-zinc-800/80 bg-zinc-900/20">
        <CardContent className="p-6">
          <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            Free trial leads
          </p>
          <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-zinc-50">
            {freeLeadsRemaining}
          </p>
          <p className="mt-1 text-xs text-zinc-600">Used before paid credits</p>
        </CardContent>
      </Card>

      <Card className="border-zinc-800/80 bg-zinc-900/20">
        <CardContent className="p-6">
          <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            Purchased credits
          </p>
          <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-zinc-50">
            {credits}
          </p>
          <p className="mt-1 text-xs text-zinc-600">
            ~{paidLeadCapacity} leads at {CREDITS_PER_LEAD} credits each
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export function UpgradeCta() {
  return (
    <Card className="border-zinc-800/80 bg-zinc-900/30">
      <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-zinc-200">Free trial used up</p>
          <p className="mt-1 text-sm text-zinc-500">
            Purchase the starter pack to keep generating leads.
          </p>
        </div>
        <Link
          href="/dashboard/billing"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-100 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
        >
          Upgrade now
        </Link>
      </CardContent>
    </Card>
  );
}
