import type { Lead } from "@/types";

const STRONG_RATING = 4.0;
const HIGH_REVIEW_COUNT = 50;
const LOW_REVIEW_COUNT = 10;

/** Rule-based insight from Places metadata and extracted contact fields. */
export function generateLeadInsight(lead: Lead): string {
  const rating = lead.rating ?? 0;
  const reviewCount = lead.reviewCount ?? 0;
  const hasWebsite = Boolean(lead.website);
  const hasEmail = Boolean(lead.email);
  const hasPhone = Boolean(lead.phone);

  if (rating >= STRONG_RATING && !hasWebsite) {
    return "Business has strong ratings but no website.";
  }

  if (reviewCount > 0 && reviewCount < LOW_REVIEW_COUNT) {
    return "Low review activity may indicate weak online presence.";
  }

  if (hasWebsite && !hasEmail) {
    return "Website available but no public email detected.";
  }

  if (!hasPhone) {
    return "No phone number listed — outreach may rely on web channels.";
  }

  if (rating >= STRONG_RATING && reviewCount >= HIGH_REVIEW_COUNT) {
    return "High review activity with strong ratings — established local presence.";
  }

  if (!hasWebsite && !hasEmail) {
    return "Business appears suitable for local SEO outreach.";
  }

  if (!hasWebsite && hasPhone) {
    return "Phone listed but no website — potential web presence gap.";
  }

  if (rating >= STRONG_RATING && hasWebsite && hasEmail) {
    return "Strong online profile with website and email — ready for direct outreach.";
  }

  if (reviewCount >= HIGH_REVIEW_COUNT && rating < STRONG_RATING) {
    return "High review volume with mixed ratings — monitor reputation before outreach.";
  }

  return "Standard local business profile — verify contact details before outreach.";
}

type LeadInput = Omit<Lead, "insight" | "quality"> & {
  insight?: string;
  quality?: Lead["quality"];
};

export function attachInsights(leads: LeadInput[]): Lead[] {
  return leads.map((lead) => ({
    ...lead,
    rating: lead.rating ?? null,
    reviewCount: lead.reviewCount ?? null,
    insight: lead.insight ?? generateLeadInsight(lead as Lead),
    quality: lead.quality ?? calculateLeadQuality(lead as Lead),
  }));
}

/** Backfill insight for leads stored before summaries were added. */
export function normalizeLead(lead: Partial<Lead> & { placeId: string; name: string }): Lead {
  return attachInsights([
    {
      placeId: lead.placeId,
      name: lead.name,
      phone: lead.phone ?? null,
      website: lead.website ?? null,
      email: lead.email ?? null,
      address: lead.address ?? null,
      rating: lead.rating ?? null,
      reviewCount: lead.reviewCount ?? null,
      insight: lead.insight,
      quality: lead.quality,
    },
  ])[0];
}

export function calculateLeadQuality(lead: Pick<Lead, "phone" | "website" | "email">) {
  const hasPhone = Boolean(lead.phone);
  const hasWebsite = Boolean(lead.website);
  const hasEmail = Boolean(lead.email);

  if (hasPhone && (hasWebsite || hasEmail)) return "HIGH" as const;
  if (hasPhone || hasWebsite || hasEmail) return "MEDIUM" as const;
  return "LOW" as const;
}
