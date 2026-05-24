import Link from "next/link";
import { LeadsTable } from "@/components/dashboard/leads-table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { listRecentSearches } from "@/lib/data";
import { normalizeLead } from "@/lib/lead-insights";
import { formatDate } from "@/lib/utils";
import { getOrCreateDbUser } from "@/lib/user";
import type { Lead } from "@/types";

export const metadata = {
  title: "Results",
};

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ searchId?: string }>;
}) {
  const user = await getOrCreateDbUser();
  if (!user) return null;

  const params = await searchParams;
  const searchId = params.searchId;

  const searches = await listRecentSearches(user.id, 20);

  const activeSearch = searchId
    ? searches.find((s) => s.id === searchId) ?? searches[0]
    : searches[0];

  const leads: Lead[] = activeSearch
    ? (activeSearch.results as Lead[]).map((lead) => normalizeLead(lead))
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-50">Lead results</h1>
        <p className="mt-1 text-zinc-400">
          View and export your generated leads with smart insights.
        </p>
      </div>

      {searches.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <p className="text-zinc-400">No searches yet.</p>
            <Button className="mt-4" asChild>
              <Link href="/dashboard/search">Run your first search</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Search history</CardTitle>
              <CardDescription>Select a search to view its leads</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {searches.map((search) => (
                  <Button
                    key={search.id}
                    variant={activeSearch?.id === search.id ? "default" : "secondary"}
                    size="sm"
                    asChild
                  >
                    <Link href={`/dashboard/results?searchId=${search.id}`}>
                      {search.category} · {search.location}
                    </Link>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {activeSearch && (
            <>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-100">
                    {activeSearch.category} in {activeSearch.location}
                  </h2>
                  <p className="text-sm text-zinc-500">
                    {formatDate(activeSearch.createdAt)} · {activeSearch.leadsCount}{" "}
                    leads
                    {activeSearch.freeLeadsUsed > 0 &&
                      ` · ${activeSearch.freeLeadsUsed} free`}
                    {activeSearch.creditsUsed > 0 &&
                      ` · ${activeSearch.creditsUsed} credits`}
                  </p>
                </div>
              </div>
              <LeadsTable leads={leads} searchId={activeSearch.id} />
            </>
          )}
        </>
      )}
    </div>
  );
}
