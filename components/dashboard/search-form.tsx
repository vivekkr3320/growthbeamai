"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CREDITS_PER_LEAD, FREE_TRIAL_LEADS } from "@/lib/constants";

export function SearchForm({
  credits,
  freeLeadsRemaining,
}: {
  credits: number;
  freeLeadsRemaining: number;
}) {
  const router = useRouter();
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, location }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error ?? "Search failed");
        return;
      }

      const usage =
        data.freeLeadsUsed > 0
          ? `${data.freeLeadsUsed} free + ${data.creditsUsed} credits`
          : `${data.creditsUsed} credits`;

      toast.success(`Found ${data.leadsCount} leads (${usage} used)`);
      router.push(`/dashboard/results?searchId=${data.searchId}`);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const canSearch =
    freeLeadsRemaining > 0 || credits >= CREDITS_PER_LEAD;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate leads</CardTitle>
        <CardDescription>
          Free trial leads ({FREE_TRIAL_LEADS} total) are used first, then paid
          credits ({CREDITS_PER_LEAD} per successful lead). Charged only after
          successful results.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category">Business category</Label>
            <Input
              id="category"
              placeholder="e.g. dentists, restaurants, gyms"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              disabled={loading || !canSearch}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              placeholder="e.g. Mumbai, Bandra West"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              disabled={loading || !canSearch}
            />
          </div>
          {!canSearch && (
            <p className="text-sm text-amber-400">
              No free leads or credits left.{" "}
              <a href="/dashboard/billing" className="underline">
                Purchase credits
              </a>{" "}
              to continue.
            </p>
          )}
          <Button
            type="submit"
            disabled={loading || !canSearch}
            className="w-full sm:w-auto"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                Generate leads
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
