import {
  createDemoPayment,
  createDemoSearch,
  findDemoSearch,
  getDemoUser,
  listDemoPayments,
  listDemoSearches,
} from "@/lib/demo-db";
import { isDemoMode } from "@/lib/runtime-config";
import { prisma } from "@/lib/prisma";
import type { Lead } from "@/types";

export async function listRecentSearches(userId: string, take = 20) {
  if (isDemoMode()) return listDemoSearches(userId, take);
  return prisma.leadSearch.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take,
  });
}

export async function createLeadSearchRecord(input: {
  userId: string;
  category: string;
  location: string;
  creditsUsed: number;
  freeLeadsUsed: number;
  leadsCount: number;
  results: Lead[];
}) {
  if (isDemoMode()) return createDemoSearch(input);
  return prisma.leadSearch.create({ data: input });
}

export async function getUserByClerkId(clerkId: string) {
  if (isDemoMode()) {
    const user = getDemoUser();
    return user.clerkId === clerkId ? user : null;
  }
  return prisma.user.findUnique({ where: { clerkId } });
}

export async function getSearchForUser(userId: string, searchId: string) {
  if (isDemoMode()) return findDemoSearch(userId, searchId);
  return prisma.leadSearch.findFirst({ where: { id: searchId, userId } });
}

export async function listPayments(userId: string, take = 20) {
  if (isDemoMode()) return listDemoPayments(userId, take);
  return prisma.payment.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take,
  });
}

export async function createPaymentRecord(input: {
  userId: string;
  razorpayOrderId: string;
  amount: number;
  credits: number;
}) {
  if (isDemoMode()) return createDemoPayment(input);
  return prisma.payment.create({
    data: { ...input, status: "PENDING" },
  });
}
