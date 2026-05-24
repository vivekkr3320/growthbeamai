import { MAX_LEADS_PER_SEARCH } from "@/lib/constants";
import { extractEmailFromWebsite } from "@/lib/email-extractor";
import { attachInsights } from "@/lib/lead-insights";
import { fetchMockLeads } from "@/lib/mock-leads";
import { isDemoMode } from "@/lib/runtime-config";
import type { Lead } from "@/types";

type PlaceSearchResult = {
  results?: Array<{
    place_id: string;
    name: string;
    rating?: number;
    user_ratings_total?: number;
  }>;
  status: string;
  error_message?: string;
};

type PlaceDetailsResult = {
  result?: {
    name?: string;
    formatted_phone_number?: string;
    international_phone_number?: string;
    website?: string;
    formatted_address?: string;
    rating?: number;
    user_ratings_total?: number;
  };
  status: string;
};

type CacheEntry<T> = { value: T; expiresAt: number };

const queryCache = new Map<string, CacheEntry<string[]>>();
const detailsCache = new Map<string, CacheEntry<PlaceDetailsResult["result"]>>();

function getFromCache<T>(cache: Map<string, CacheEntry<T>>, key: string) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

function setCache<T>(
  cache: Map<string, CacheEntry<T>>,
  key: string,
  value: T,
  ttlMs: number
) {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

function getApiKey() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    throw new Error("GOOGLE_PLACES_API_KEY is not configured");
  }
  return key;
}

async function textSearch(query: string) {
  const cached = getFromCache(queryCache, query);
  if (cached) {
    return cached;
  }

  const params = new URLSearchParams({
    query,
    key: getApiKey(),
  });

  const res = await fetch(
    `https://maps.googleapis.com/maps/api/place/textsearch/json?${params}`
  );

  if (!res.ok) {
    throw new Error("Google Places text search failed");
  }

  const json = (await res.json()) as PlaceSearchResult;

  const placeIds = (json.results ?? [])
    .map((r) => r.place_id)
    .filter(Boolean)
    .slice(0, MAX_LEADS_PER_SEARCH);

  setCache(queryCache, query, placeIds, 5 * 60_000);
  return placeIds;
}

async function placeDetails(placeId: string) {
  const cached = getFromCache(detailsCache, placeId);
  if (cached) {
    return cached;
  }

  const params = new URLSearchParams({
    place_id: placeId,
    fields:
      "name,formatted_phone_number,international_phone_number,website,formatted_address,rating,user_ratings_total",
    key: getApiKey(),
  });

  const res = await fetch(
    `https://maps.googleapis.com/maps/api/place/details/json?${params}`
  );

  if (!res.ok) {
    throw new Error("Google Places details failed");
  }

  const json = (await res.json()) as PlaceDetailsResult;
  if (json.status === "OK" && json.result) {
    setCache(detailsCache, placeId, json.result, 60 * 60_000);
  }
  return json.result ?? null;
}

export async function fetchLeads(
  category: string,
  location: string
): Promise<Lead[]> {
  if (isDemoMode() || !process.env.GOOGLE_PLACES_API_KEY) {
    return fetchMockLeads(category, location);
  }

  const query = `${category} in ${location}`;
  const placeIds = await textSearch(query);
  const rawLeads: Parameters<typeof attachInsights>[0] = [];

  // Concurrency-limited details fetching to keep latency low.
  const concurrency = 4;
  for (let i = 0; i < placeIds.length; i += concurrency) {
    const batch = placeIds.slice(i, i + concurrency);
    const batchResults = await Promise.all(
      batch.map(async (placeId) => {
        try {
          const details = await placeDetails(placeId);
          if (!details) return null;

          const website = details.website ?? null;
          const email = await extractEmailFromWebsite(website);

          return {
            placeId,
            name: details.name ?? "Unknown",
            phone:
              details.formatted_phone_number ??
              details.international_phone_number ??
              null,
            website,
            email,
            address: details.formatted_address ?? null,
            rating: details.rating ?? null,
            reviewCount: details.user_ratings_total ?? null,
          };
        } catch {
          return null;
        }
      })
    );

    for (const lead of batchResults) {
      if (lead) rawLeads.push(lead);
    }
  }

  // De-duplicate by placeId (defensive).
  const unique = new Map<string, (typeof rawLeads)[number]>();
  for (const lead of rawLeads) {
    unique.set(lead.placeId, lead);
  }

  return attachInsights(Array.from(unique.values()));
}
