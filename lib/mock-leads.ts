import { attachInsights } from "@/lib/lead-insights";
import type { Lead } from "@/types";

export function fetchMockLeads(category: string, location: string): Lead[] {
  const base = `${category} · ${location}`;
  const samples = [
    {
      placeId: `demo-${base}-1`,
      name: `${capitalize(category)} Pro ${location}`,
      phone: "+91 98765 43210",
      website: "https://example.com",
      email: "hello@example.com",
      address: `${location}, India`,
      rating: 4.6,
      reviewCount: 128,
    },
    {
      placeId: `demo-${base}-2`,
      name: `${capitalize(category)} Hub`,
      phone: "+91 91234 56789",
      website: null,
      email: null,
      address: `${location}, India`,
      rating: 4.2,
      reviewCount: 42,
    },
    {
      placeId: `demo-${base}-3`,
      name: `City ${capitalize(category)} Co.`,
      phone: "+91 99887 76655",
      website: "https://citybiz.example",
      email: null,
      address: `Near central ${location}`,
      rating: 3.9,
      reviewCount: 18,
    },
    {
      placeId: `demo-${base}-4`,
      name: `${capitalize(category)} Express`,
      phone: null,
      website: "https://express.example",
      email: "contact@express.example",
      address: `${location} Main Road`,
      rating: 4.8,
      reviewCount: 210,
    },
    {
      placeId: `demo-${base}-5`,
      name: `Local ${capitalize(category)} Studio`,
      phone: "+91 90000 11122",
      website: null,
      email: null,
      address: `${location} Market`,
      rating: 3.5,
      reviewCount: 7,
    },
  ];

  return attachInsights(samples);
}

function capitalize(value: string) {
  return value.trim().charAt(0).toUpperCase() + value.trim().slice(1);
}
