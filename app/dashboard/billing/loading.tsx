export default function BillingLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 w-32 rounded-lg bg-zinc-800" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-56 rounded-xl bg-zinc-800" />
        <div className="h-56 rounded-xl bg-zinc-800" />
      </div>
      <div className="h-72 rounded-xl bg-zinc-800" />
    </div>
  );
}

