import { CreditsDisplay, UpgradeCta } from "@/components/dashboard/credits-display";
import { SearchForm } from "@/components/dashboard/search-form";
import { getOrCreateDbUser } from "@/lib/user";

export const metadata = {
  title: "Search",
};

export default async function SearchPage() {
  const user = await getOrCreateDbUser();
  if (!user) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-50">Search leads</h1>
        <p className="mt-1 text-zinc-400">
          Enter a business category and location to discover local contacts.
        </p>
      </div>
      <CreditsDisplay
        credits={user.credits}
        freeLeadsRemaining={user.freeLeadsRemaining}
      />
      {user.freeLeadsRemaining === 0 && user.credits < 3 && <UpgradeCta />}
      <SearchForm
        credits={user.credits}
        freeLeadsRemaining={user.freeLeadsRemaining}
      />
    </div>
  );
}
