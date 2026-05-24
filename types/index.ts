export type Lead = {
  name: string;
  phone: string | null;
  website: string | null;
  email: string | null;
  address: string | null;
  placeId: string;
  rating: number | null;
  reviewCount: number | null;
  insight: string;
  quality: "HIGH" | "MEDIUM" | "LOW";
};

export type LeadSearchResult = {
  id: string;
  category: string;
  location: string;
  creditsUsed: number;
  freeLeadsUsed: number;
  leadsCount: number;
  results: Lead[];
  createdAt: string;
};

export type PaymentRecord = {
  id: string;
  amount: number;
  credits: number;
  status: string;
  createdAt: string;
};

export type UserBalance = {
  credits: number;
  freeLeadsRemaining: number;
};
