import { currentUser } from "@clerk/nextjs/server";
import { FREE_TRIAL_LEADS } from "@/lib/constants";
import { getDemoUser } from "@/lib/demo-db";
import { prisma } from "@/lib/prisma";
import { isDemoMode } from "@/lib/runtime-config";

async function resolveFreeTrialEligibility(email: string, clerkId: string) {
  if (!email) return 0;

  const existingByEmail = await prisma.user.findUnique({
    where: { email },
    select: { clerkId: true, freeLeadsRemaining: true },
  });

  if (existingByEmail && existingByEmail.clerkId !== clerkId) {
    return 0;
  }

  return FREE_TRIAL_LEADS;
}

export async function getOrCreateDbUser() {
  if (isDemoMode()) {
    return getDemoUser();
  }

  const clerkUser = await currentUser();
  if (!clerkUser) {
    return null;
  }

  const email =
    clerkUser.emailAddresses.find((e) => e.id === clerkUser.primaryEmailAddressId)
      ?.emailAddress ??
    clerkUser.emailAddresses[0]?.emailAddress ??
    "";

  const existing = await prisma.user.findUnique({
    where: { clerkId: clerkUser.id },
  });

  if (existing) {
    if (existing.email !== email && email) {
      return prisma.user.update({
        where: { id: existing.id },
        data: { email },
      });
    }
    return existing;
  }

  const freeLeadsRemaining = await resolveFreeTrialEligibility(
    email,
    clerkUser.id
  );

  return prisma.user.create({
    data: {
      clerkId: clerkUser.id,
      email: email || `user_${clerkUser.id}@placeholder.local`,
      credits: 0,
      freeLeadsRemaining,
    },
  });
}

export async function requireDbUser() {
  const user = await getOrCreateDbUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}
