import Link from "next/link";
import { ArrowRight, History } from "lucide-react";
import { CreditsDisplay, UpgradeCta } from "@/components/dashboard/credits-display";
import { SearchForm } from "@/components/dashboard/search-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { listRecentSearches } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { getOrCreateDbUser } from "@/lib/user";
import { CREDITS_PER_LEAD } from "@/lib/constants";

export default async function DashboardPage() {
  const user = await getOrCreateDbUser();
  if (!user) return null;

  const recentSearches = await listRecentSearches(user.id, 10);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-50">Dashboard</h1>
        <p className="mt-1 text-zinc-400">
          Welcome back. Generate local business leads in seconds.
        </p>
      </div>

      <CreditsDisplay
        credits={user.credits}
        freeLeadsRemaining={user.freeLeadsRemaining}
      />

      {user.freeLeadsRemaining === 0 && user.credits < CREDITS_PER_LEAD && (
        <UpgradeCta />
      )}

      <SearchForm
        credits={user.credits}
        freeLeadsRemaining={user.freeLeadsRemaining}
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-zinc-400" />
              Recent searches
            </CardTitle>
            <CardDescription>Your latest lead generation runs</CardDescription>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/results">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentSearches.length === 0 ? (
            <p className="text-sm text-zinc-500 py-4 text-center">
              No searches yet. Run your first search above.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-800">
              {recentSearches.map((search) => (
                <li
                  key={search.id}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-zinc-200">
                      {search.category} · {search.location}
                    </p>
                    <p className="text-sm text-zinc-500">
                      {formatDate(search.createdAt)} · {search.leadsCount} leads
                      {search.freeLeadsUsed > 0 &&
                        ` · ${search.freeLeadsUsed} free`}
                      {search.creditsUsed > 0 &&
                        ` · ${search.creditsUsed} credits`}
                    </p>
                  </div>
                  <Button variant="secondary" size="sm" asChild>
                    <Link href={`/dashboard/results?searchId=${search.id}`}>
                      View results
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
