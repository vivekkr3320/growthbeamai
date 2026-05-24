/** True when running without real third-party credentials (no .env required). */
export function isDemoMode() {
  if (process.env.GROWTHBEAM_DEMO_MODE === "true") return true;
  if (process.env.GROWTHBEAM_DEMO_MODE === "false") return false;

  const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "";
  const clerkSecret = process.env.CLERK_SECRET_KEY ?? "";

  if (!clerkKey || !clerkSecret) return true;

  const placeholderClerk =
    clerkKey.includes("...") ||
    clerkKey === "pk_test_..." ||
    clerkSecret === "sk_test_...";

  return placeholderClerk;
}
