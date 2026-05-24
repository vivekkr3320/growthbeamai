"use client";

import { useMemo, useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Lead } from "@/types";

export function LeadsTable({
  leads,
  searchId,
}: {
  leads: Lead[];
  searchId: string;
}) {
  if (leads.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-700 p-12 text-center">
        <p className="text-zinc-400">No leads in this search.</p>
      </div>
    );
  }

  function handleExport() {
    window.location.href = `/api/leads/export?searchId=${searchId}`;
  }

  const [noWebsiteOnly, setNoWebsiteOnly] = useState(false);

  const filteredLeads = useMemo(() => {
    if (!noWebsiteOnly) return leads;
    return leads.filter((l) => !l.website);
  }, [leads, noWebsiteOnly]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-center gap-2 text-sm text-zinc-400">
          <input
            type="checkbox"
            checked={noWebsiteOnly}
            onChange={(e) => setNoWebsiteOnly(e.target.checked)}
            className="h-4 w-4 accent-violet-500"
          />
          No website only
        </label>
        <Button variant="secondary" onClick={handleExport}>
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-zinc-800">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-zinc-800 bg-zinc-900/80">
            <tr>
              <th className="px-4 py-3 font-medium text-zinc-300">Business</th>
              <th className="px-4 py-3 font-medium text-zinc-300">Quality</th>
              <th className="px-4 py-3 font-medium text-zinc-300">Phone</th>
              <th className="px-4 py-3 font-medium text-zinc-300">Email</th>
              <th className="px-4 py-3 font-medium text-zinc-300">Website</th>
              <th className="px-4 py-3 font-medium text-zinc-300">Location</th>
              <th className="px-4 py-3 font-medium text-zinc-300 min-w-[220px]">
                Smart insight
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {filteredLeads.map((lead) => (
              <tr key={lead.placeId} className="hover:bg-zinc-900/50 align-top">
                <td className="px-4 py-3 font-medium text-zinc-100">
                  {lead.name}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      lead.quality === "HIGH"
                        ? "success"
                        : lead.quality === "MEDIUM"
                          ? "default"
                          : "warning"
                    }
                  >
                    {lead.quality}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-zinc-400">{lead.phone ?? "—"}</td>
                <td className="px-4 py-3 text-zinc-400">{lead.email ?? "—"}</td>
                <td className="px-4 py-3">
                  {lead.website ? (
                    <a
                      href={lead.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-violet-400 hover:text-violet-300"
                    >
                      Visit <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-zinc-500">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-zinc-400 max-w-[180px]">
                  {lead.address ?? "—"}
                </td>
                <td className="px-4 py-3 text-zinc-400 text-xs leading-relaxed max-w-[280px]">
                  {lead.insight}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
