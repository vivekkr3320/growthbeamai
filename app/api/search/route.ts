import { NextResponse } from "next/server";
import {
  chargeForSuccessfulLeads,
  hasSearchCapacity,
  isSuccessfulLead,
  maxAffordableLeads,
} from "@/lib/credits";
import { createLeadSearchRecord } from "@/lib/data";
import { getDemoUser } from "@/lib/demo-db";
import { fetchLeads } from "@/lib/google-places";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { isDemoMode } from "@/lib/runtime-config";
import { getSessionUserId } from "@/lib/auth-session";
import { requireDbUser } from "@/lib/user";
import { searchSchema } from "@/lib/validators";
import type { Lead } from "@/types";

export async function POST(req: Request) {
  try {
    const clerkId = await getSessionUserId();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ip = getClientIp(req);
    const userLimit = rateLimit(`search:user:${clerkId}`, {
      limit: 15,
      windowMs: 60_000,
    });
    const ipLimit = rateLimit(`search:ip:${ip}`, { limit: 40, windowMs: 60_000 });
    if (!userLimit.success || !ipLimit.success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = searchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const user = await requireDbUser();
    const { category, location } = parsed.data;

    if (!hasSearchCapacity(user)) {
      return NextResponse.json(
        {
          error:
            "No free leads or credits remaining. Purchase a credit pack to continue.",
        },
        { status: 402 }
      );
    }

    const allLeads = await fetchLeads(category, location);
    const successfulLeads = allLeads.filter(isSuccessfulLead);

    const affordableCount = maxAffordableLeads(user);
    const uniqueSuccessful = Array.from(
      new Map(successfulLeads.map((l) => [l.placeId, l])).values()
    );
    const leadsToCharge = uniqueSuccessful.slice(0, affordableCount);

    if (leadsToCharge.length === 0) {
      return NextResponse.json(
        {
          error:
            user.freeLeadsRemaining > 0
              ? "No successful leads found for this search."
              : "Insufficient credits for any leads. Purchase a credit pack to continue.",
        },
        { status: 402 }
      );
    }

    const { freeLeadsUsed, creditsUsed } = await chargeForSuccessfulLeads(
      user.id,
      leadsToCharge.length
    );

    const search = await createLeadSearchRecord({
      userId: user.id,
      category,
      location,
      creditsUsed,
      freeLeadsUsed,
      leadsCount: leadsToCharge.length,
      results: leadsToCharge as unknown as Lead[],
    });

    const balance = isDemoMode()
      ? getDemoUser()
      : await (await import("@/lib/prisma")).prisma.user.findUnique({
          where: { id: user.id },
        });

    return NextResponse.json({
      searchId: search.id,
      leadsCount: leadsToCharge.length,
      creditsUsed,
      freeLeadsUsed,
      creditsRemaining: balance?.credits ?? 0,
      freeLeadsRemaining: balance?.freeLeadsRemaining ?? 0,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "UNAUTHORIZED") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      if (
        error.message === "INSUFFICIENT_CREDITS" ||
        error.message === "INSUFFICIENT_FREE_LEADS"
      ) {
        return NextResponse.json(
          { error: "Insufficient balance. Please refresh and try again." },
          { status: 402 }
        );
      }
    }
    console.error("[search]", error);
    return NextResponse.json(
      { error: "Failed to generate leads" },
      { status: 500 }
    );
  }
}
