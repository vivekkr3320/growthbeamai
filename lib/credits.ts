import { CREDITS_PER_LEAD } from "@/lib/constants";
import { demoChargeForLeads } from "@/lib/demo-db";
import { prisma } from "@/lib/prisma";
import { isDemoMode } from "@/lib/runtime-config";
import type { Lead } from "@/types";

export function isSuccessfulLead(lead: Lead) {
  if (!lead.name?.trim()) return false;
  return Boolean(lead.phone || lead.website || lead.email);
}

export function calculateCreditsForLeads(leadCount: number) {
  return leadCount * CREDITS_PER_LEAD;
}

export function hasSearchCapacity(user: {
  credits: number;
  freeLeadsRemaining: number;
}) {
  return user.freeLeadsRemaining > 0 || user.credits >= CREDITS_PER_LEAD;
}

export function maxAffordableLeads(user: {
  credits: number;
  freeLeadsRemaining: number;
}) {
  const paidLeads = Math.floor(user.credits / CREDITS_PER_LEAD);
  return user.freeLeadsRemaining + paidLeads;
}

export type ChargeResult = {
  freeLeadsUsed: number;
  creditsUsed: number;
};

export async function chargeForSuccessfulLeads(
  userId: string,
  leadCount: number
): Promise<ChargeResult> {
  if (leadCount <= 0) {
    return { freeLeadsUsed: 0, creditsUsed: 0 };
  }

  if (isDemoMode()) {
    return demoChargeForLeads(userId, leadCount);
  }

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({ where: { id: userId } });
    if (!user) throw new Error("USER_NOT_FOUND");

    const freeLeadsUsed = Math.min(user.freeLeadsRemaining, leadCount);
    const paidLeadCount = leadCount - freeLeadsUsed;
    const creditsUsed = calculateCreditsForLeads(paidLeadCount);

    if (creditsUsed > user.credits) {
      throw new Error("INSUFFICIENT_CREDITS");
    }

    if (freeLeadsUsed > 0) {
      const freeUpdate = await tx.user.updateMany({
        where: {
          id: userId,
          freeLeadsRemaining: { gte: freeLeadsUsed },
        },
        data: {
          freeLeadsRemaining: { decrement: freeLeadsUsed },
        },
      });
      if (freeUpdate.count === 0) {
        throw new Error("INSUFFICIENT_FREE_LEADS");
      }
    }

    if (creditsUsed > 0) {
      const creditUpdate = await tx.user.updateMany({
        where: {
          id: userId,
          credits: { gte: creditsUsed },
        },
        data: {
          credits: { decrement: creditsUsed },
        },
      });
      if (creditUpdate.count === 0) {
        throw new Error("INSUFFICIENT_CREDITS");
      }
    }

    return { freeLeadsUsed, creditsUsed };
  });
}

export async function addCredits(userId: string, amount: number) {
  if (isDemoMode()) {
    const { demoAddCredits } = await import("@/lib/demo-db");
    demoAddCredits(userId, amount);
    return;
  }
  await prisma.user.update({
    where: { id: userId },
    data: { credits: { increment: amount } },
  });
}
