export function DemoModeBanner() {
  return (
    <div className="border-b border-zinc-800 bg-zinc-900/80 px-4 py-2 text-center text-xs text-zinc-500">
      Demo mode — mock data, no <code className="text-zinc-400">.env</code> required.
      Add production keys to enable live search and payments.
    </div>
  );
}
