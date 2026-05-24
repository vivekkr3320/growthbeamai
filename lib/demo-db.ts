import { CREDITS_PER_LEAD, FREE_TRIAL_LEADS, STARTER_PACK_CREDITS } from "@/lib/constants";
import type { Lead } from "@/types";

export type DemoUser = {
  id: string;
  clerkId: string;
  email: string;
  credits: number;
  freeLeadsRemaining: number;
  createdAt: Date;
  updatedAt: Date;
};

export type DemoLeadSearch = {
  id: string;
  userId: string;
  category: string;
  location: string;
  creditsUsed: number;
  freeLeadsUsed: number;
  leadsCount: number;
  results: Lead[];
  createdAt: Date;
};

export type DemoPayment = {
  id: string;
  userId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string | null;
  amount: number;
  credits: number;
  status: "PENDING" | "COMPLETED" | "FAILED";
  createdAt: Date;
  updatedAt: Date;
};

type Store = {
  user: DemoUser;
  searches: DemoLeadSearch[];
  payments: DemoPayment[];
};

const DEMO_CLERK_ID = "demo-local-user";

function createStore(): Store {
  const now = new Date();
  return {
    user: {
      id: "demo-user-id",
      clerkId: DEMO_CLERK_ID,
      email: "demo@localhost",
      credits: 0,
      freeLeadsRemaining: FREE_TRIAL_LEADS,
      createdAt: now,
      updatedAt: now,
    },
    searches: [],
    payments: [],
  };
}

function getStore(): Store {
  const g = globalThis as unknown as { __growthbeamDemoStore?: Store };
  if (!g.__growthbeamDemoStore) {
    g.__growthbeamDemoStore = createStore();
  }
  return g.__growthbeamDemoStore;
}

export function getDemoClerkId() {
  return DEMO_CLERK_ID;
}

export function getDemoUser() {
  return { ...getStore().user };
}

export function updateDemoUser(
  patch: Partial<Pick<DemoUser, "credits" | "freeLeadsRemaining" | "email">>
) {
  const store = getStore();
  store.user = { ...store.user, ...patch, updatedAt: new Date() };
  return getDemoUser();
}

export function listDemoSearches(userId: string, take = 20) {
  return getStore()
    .searches.filter((s) => s.userId === userId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, take);
}

export function createDemoSearch(input: {
  userId: string;
  category: string;
  location: string;
  creditsUsed: number;
  freeLeadsUsed: number;
  leadsCount: number;
  results: Lead[];
}) {
  const search: DemoLeadSearch = {
    id: `demo-search-${Date.now()}`,
    createdAt: new Date(),
    ...input,
  };
  getStore().searches.unshift(search);
  return search;
}

export function findDemoSearch(userId: string, searchId: string) {
  return getStore().searches.find((s) => s.userId === userId && s.id === searchId) ?? null;
}

export function listDemoPayments(userId: string, take = 20) {
  return getStore()
    .payments.filter((p) => p.userId === userId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, take);
}

export function createDemoPayment(input: {
  userId: string;
  razorpayOrderId: string;
  amount: number;
  credits: number;
}) {
  const now = new Date();
  const payment: DemoPayment = {
    id: `demo-pay-${Date.now()}`,
    userId: input.userId,
    razorpayOrderId: input.razorpayOrderId,
    razorpayPaymentId: null,
    amount: input.amount,
    credits: input.credits,
    status: "PENDING",
    createdAt: now,
    updatedAt: now,
  };
  getStore().payments.unshift(payment);
  return payment;
}

export function completeDemoPayment(orderId: string, paymentId: string) {
  const store = getStore();
  const payment = store.payments.find((p) => p.razorpayOrderId === orderId);
  if (!payment) return null;
  if (payment.status === "COMPLETED") return { payment, creditsAdded: 0 };

  const duplicate = store.payments.find(
    (p) => p.razorpayPaymentId === paymentId && p.id !== payment.id
  );
  if (duplicate) return null;

  payment.status = "COMPLETED";
  payment.razorpayPaymentId = paymentId;
  payment.updatedAt = new Date();
  store.user.credits += payment.credits;
  store.user.updatedAt = new Date();

  return { payment, creditsAdded: payment.credits };
}

export function demoChargeForLeads(userId: string, leadCount: number) {
  const store = getStore();
  if (store.user.id !== userId) throw new Error("USER_NOT_FOUND");

  const freeLeadsUsed = Math.min(store.user.freeLeadsRemaining, leadCount);
  const paidLeadCount = leadCount - freeLeadsUsed;
  const creditsUsed = paidLeadCount * CREDITS_PER_LEAD;

  if (creditsUsed > store.user.credits) throw new Error("INSUFFICIENT_CREDITS");

  store.user.freeLeadsRemaining -= freeLeadsUsed;
  store.user.credits -= creditsUsed;
  store.user.updatedAt = new Date();

  return { freeLeadsUsed, creditsUsed };
}

export function demoAddCredits(userId: string, amount: number) {
  const store = getStore();
  if (store.user.id !== userId) return;
  store.user.credits += amount;
  store.user.updatedAt = new Date();
}

export function demoGrantStarterPack(userId: string) {
  demoAddCredits(userId, STARTER_PACK_CREDITS);
}
