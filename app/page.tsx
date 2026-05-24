import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileSpreadsheet,
  MapPin,
  Shield,
} from "lucide-react";
import { DashboardMockup } from "@/components/marketing/dashboard-mockup";
import { MarketingFooter } from "@/components/marketing/footer";
import { MarketingHeader } from "@/components/marketing/header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CREDITS_PER_LEAD,
  FREE_TRIAL_LEADS,
  STARTER_PACK_PRICE_INR,
} from "@/lib/constants";

const trustStats = [
  { label: "Leads generated", value: "83,000+" },
  { label: "Data source", value: "Google Places" },
  { label: "Avg. search time", value: "< 2 min" },
];

const capabilities = [
  {
    title: "Category + location search",
    description:
      "Target dentists in Mumbai, gyms in Bangalore, or any local niche. Operational, not exploratory.",
  },
  {
    title: "Contact enrichment",
    description:
      "Phone, website, address, and email when discoverable from the business site.",
  },
  {
    title: "Smart insight summaries",
    description:
      "Rule-based signals on ratings, reviews, and web presence — no AI API costs.",
  },
  {
    title: "CSV export",
    description:
      "Export leads with insights and quality tags. Drop into your existing outreach stack.",
  },
];

const faqs = [
  {
    q: "Do I need a CRM or outreach tool?",
    a: "No. GrowthBeamAI is lead discovery only — no CRM bloat, no AI agents, no automation layers you didn't ask for.",
  },
  {
    q: "When am I charged?",
    a: "Only after a successful lead is returned (name plus phone, website, or email). Free trial leads are used first.",
  },
  {
    q: "Where does the data come from?",
    a: "Google Places API for business listings, plus lightweight website scanning for public emails.",
  },
];

export default function LandingPage() {
  const ctaHref = "/dashboard";

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950">
      <MarketingHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative border-b border-zinc-800/80">
          <div className="marketing-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="max-w-xl">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  Local outreach intelligence
                </p>
                <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.1]">
                  Find local business leads you can actually reach
                </h1>
                <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-zinc-400">
                  Built for agencies and solo operators running local outreach.
                  Google-powered discovery, enriched contacts, and insight
                  summaries — without CRM bloat or AI agents.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button size="lg" className="h-11 px-6" asChild>
                    <Link href={ctaHref}>
                      Start with {FREE_TRIAL_LEADS} free leads
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Link
                    href="/pricing"
                    className="inline-flex h-11 items-center justify-center px-2 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                  >
                    View pricing
                    <ChevronRight className="ml-0.5 h-4 w-4" />
                  </Link>
                </div>

                <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-zinc-800/80 pt-8">
                  {trustStats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                        {stat.label}
                      </dt>
                      <dd className="mt-1 text-lg font-semibold tabular-nums tracking-tight text-zinc-100">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:pl-4">
                <p className="mb-3 text-center text-[11px] font-medium uppercase tracking-wider text-zinc-600 lg:text-left">
                  Product preview
                </p>
                <DashboardMockup />
              </div>
            </div>
          </div>
        </section>

        {/* Positioning strip */}
        <section className="border-b border-zinc-800/80 bg-zinc-900/20">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-5 text-sm text-zinc-500 sm:px-6">
            <span className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-zinc-600" />
              Built for agencies & local outreach
            </span>
            <span className="hidden h-4 w-px bg-zinc-800 sm:block" />
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-zinc-600" />
              Google-powered business discovery
            </span>
            <span className="hidden h-4 w-px bg-zinc-800 sm:block" />
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-zinc-600" />
              Pay only for successful leads
            </span>
          </div>
        </section>

        {/* How it works */}
        <section id="workflow" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="max-w-lg">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              Workflow
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Signup to CSV in four steps
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              Designed for speed and operational clarity — not feature sprawl.
            </p>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-800/80 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Create account", desc: `${FREE_TRIAL_LEADS} free leads, no card` },
              { step: "02", title: "Search", desc: "Category + city or neighbourhood" },
              { step: "03", title: "Review", desc: "Quality tags & smart insights" },
              { step: "04", title: "Export", desc: "CSV into your outreach workflow" },
            ].map((item) => (
              <li
                key={item.step}
                className="bg-zinc-950/90 p-6 backdrop-blur-sm"
              >
                <span className="font-mono text-xs text-zinc-600">{item.step}</span>
                <p className="mt-3 font-medium text-zinc-100">{item.title}</p>
                <p className="mt-1.5 text-sm text-zinc-500">{item.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Capabilities */}
        <section className="border-y border-zinc-800/80 bg-zinc-900/15">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <div className="max-w-lg">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                Capabilities
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-50">
                Everything required. Nothing extra.
              </h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {capabilities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6 shadow-sm shadow-black/20"
                >
                  <h3 className="font-medium text-zinc-100">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Insight example */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                Smart insights
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-50">
                Context before you reach out
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                Each lead includes a rule-based summary from ratings, review
                volume, and contact gaps — so you know whether it&apos;s an SEO
                pitch, a web build, or a direct call.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-zinc-200">Bandra Dental Care</p>
                  <p className="mt-1 text-xs text-zinc-500">Dentists · Mumbai</p>
                </div>
                <Badge variant="success">HIGH</Badge>
              </div>
              <p className="mt-4 rounded-lg border border-zinc-800/60 bg-zinc-950/80 px-4 py-3 text-sm leading-relaxed text-zinc-400">
                Business has strong ratings but no website. Appears suitable for
                local SEO outreach.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-zinc-500">
                <span>★ 4.6 · 128 reviews</span>
                <span>+91 98765 43210</span>
                <span>No website</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="border-t border-zinc-800/80 bg-zinc-900/20">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-zinc-800/80 bg-zinc-950/80 p-8 sm:flex-row sm:items-center sm:p-10">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  Pricing
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">
                  ₹{STARTER_PACK_PRICE_INR}{" "}
                  <span className="text-lg font-normal text-zinc-500">
                    starter pack
                  </span>
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  {FREE_TRIAL_LEADS} free leads first · then {CREDITS_PER_LEAD}{" "}
                  credits per successful lead
                </p>
              </div>
              <Button size="lg" asChild>
                <Link href={ctaHref}>
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            FAQ
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-50">
            Common questions
          </h2>
          <dl className="mt-10 space-y-8">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <dt className="flex gap-2 font-medium text-zinc-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                  {faq.q}
                </dt>
                <dd className="mt-2 pl-6 text-sm leading-relaxed text-zinc-500">
                  {faq.a}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Final CTA */}
        <section className="border-t border-zinc-800/80">
          <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
            <FileSpreadsheet className="mx-auto h-8 w-8 text-zinc-600" />
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-50">
              Run your first search today
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-zinc-500">
              No CRM setup. No AI agents. Just leads you can export and use.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href={ctaHref}>
                Start with {FREE_TRIAL_LEADS} free leads
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
