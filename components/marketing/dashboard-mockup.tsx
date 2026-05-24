import { Badge } from "@/components/ui/badge";

const mockLeads = [
  {
    name: "Bandra Dental Care",
    phone: "+91 98765 43210",
    email: "hello@bandradental.in",
    website: "bandradental.in",
    quality: "HIGH" as const,
    insight: "Strong ratings but no public email on website.",
  },
  {
    name: "Smile Studio Mumbai",
    phone: "+91 91234 56789",
    email: null,
    website: null,
    quality: "MEDIUM" as const,
    insight: "Phone listed — potential web presence gap.",
  },
  {
    name: "City Orthodontics",
    phone: "+91 99887 76655",
    email: "contact@cityortho.in",
    website: "cityortho.in",
    quality: "HIGH" as const,
    insight: "Ready for direct outreach — website and email found.",
  },
];

export function DashboardMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-zinc-700/40 to-transparent opacity-60" />
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/90 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/50 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
            <div className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
            <div className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
          </div>
          <span className="text-xs font-medium text-zinc-500">
            growthbeam.ai / results
          </span>
          <span className="text-xs text-zinc-600">···</span>
        </div>

        <div className="border-b border-zinc-800/60 px-4 py-4 sm:px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                Search results
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-200">
                Dentists · Mumbai
              </p>
            </div>
            <div className="flex gap-6 text-right">
              <div>
                <p className="text-[11px] text-zinc-500">Free leads</p>
                <p className="text-lg font-semibold tabular-nums text-zinc-100">7</p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500">Credits</p>
                <p className="text-lg font-semibold tabular-nums text-zinc-100">291</p>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800/80 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                <th className="px-4 py-2.5 sm:px-5">Business</th>
                <th className="px-3 py-2.5">Quality</th>
                <th className="px-3 py-2.5">Contact</th>
                <th className="hidden px-3 py-2.5 sm:table-cell min-w-[200px]">
                  Smart insight
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {mockLeads.map((lead) => (
                <tr key={lead.name} className="bg-zinc-950/40">
                  <td className="px-4 py-3 sm:px-5">
                    <p className="font-medium text-zinc-200">{lead.name}</p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 sm:hidden">
                      {lead.insight}
                    </p>
                  </td>
                  <td className="px-3 py-3">
                    <Badge
                      variant={
                        lead.quality === "HIGH"
                          ? "success"
                          : lead.quality === "MEDIUM"
                            ? "default"
                            : "warning"
                      }
                      className="text-[10px]"
                    >
                      {lead.quality}
                    </Badge>
                  </td>
                  <td className="px-3 py-3 text-zinc-400">
                    <p>{lead.phone}</p>
                    <p className="mt-0.5 truncate max-w-[140px]">
                      {lead.email ?? lead.website ?? "—"}
                    </p>
                  </td>
                  <td className="hidden px-3 py-3 text-zinc-500 sm:table-cell">
                    {lead.insight}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-800/60 bg-zinc-900/30 px-4 py-2.5 sm:px-5">
          <span className="text-[11px] text-zinc-500">3 leads · 0 credits used</span>
          <span className="rounded-md border border-zinc-700/80 bg-zinc-800/50 px-2 py-1 text-[11px] font-medium text-zinc-300">
            Export CSV
          </span>
        </div>
      </div>
    </div>
  );
}
