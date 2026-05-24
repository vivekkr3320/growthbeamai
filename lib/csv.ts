import type { Lead } from "@/types";

export function leadsToCsv(leads: Lead[]) {
  const headers = [
    "Name",
    "Phone",
    "Website",
    "Email",
    "Location",
    "Smart Insight",
  ];
  const rows = leads.map((lead) =>
    [
      lead.name,
      lead.phone ?? "",
      lead.website ?? "",
      lead.email ?? "",
      lead.address ?? "",
      lead.insight ?? "",
    ]
      .map(escapeCsvField)
      .join(",")
  );

  return [headers.join(","), ...rows].join("\n");
}

function escapeCsvField(value: string) {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
