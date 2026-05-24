const EMAIL_REGEX =
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

const IGNORED_DOMAINS = [
  "example.com",
  "sentry.io",
  "wixpress.com",
  "schema.org",
];

export async function extractEmailFromWebsite(
  websiteUrl: string | null
): Promise<string | null> {
  if (!websiteUrl) return null;

  let url = websiteUrl.trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = `https://${url}`;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "GrowthBeamAI/1.0 (+https://growthbeam.ai)",
        Accept: "text/html",
      },
      redirect: "follow",
    });

    clearTimeout(timeout);

    if (!response.ok) return null;

    const html = await response.text();
    const matches = html.match(EMAIL_REGEX) ?? [];

    for (const email of matches) {
      const lower = email.toLowerCase();
      const domain = lower.split("@")[1];
      if (!domain) continue;
      if (IGNORED_DOMAINS.some((d) => domain.endsWith(d))) continue;
      if (lower.includes("noreply") || lower.includes("no-reply")) continue;
      return email;
    }

    return null;
  } catch {
    return null;
  }
}
