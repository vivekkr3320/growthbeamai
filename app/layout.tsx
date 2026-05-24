import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { AppProviders } from "@/components/app-providers";
import { DemoModeBanner } from "@/components/demo-mode-banner";
import { isDemoMode } from "@/lib/runtime-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GrowthBeamAI — Local Business Lead Generation",
    template: "%s | GrowthBeamAI",
  },
  description:
    "Extract local business leads with phone, website, and email using Google Places. Pay only for successful results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const demo = isDemoMode();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-950 text-zinc-50">
        {demo && <DemoModeBanner />}
        <AppProviders demo={demo}>{children}</AppProviders>
        <Toaster
          theme="dark"
          position="top-right"
          toastOptions={{
            classNames: {
              toast: "bg-zinc-900 border-zinc-800 text-zinc-100",
            },
          }}
        />
      </body>
    </html>
  );
}
