"use client";

import { ClerkProvider } from "@clerk/nextjs";

export function AppProviders({
  children,
  demo,
}: {
  children: React.ReactNode;
  demo: boolean;
}) {
  if (demo) return children;
  return <ClerkProvider>{children}</ClerkProvider>;
}
