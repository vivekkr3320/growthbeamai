import { auth } from "@clerk/nextjs/server";
import { getDemoClerkId } from "@/lib/demo-db";
import { isDemoMode } from "@/lib/runtime-config";

export async function getSessionUserId(): Promise<string | null> {
  if (isDemoMode()) return getDemoClerkId();
  const { userId } = await auth();
  return userId;
}
