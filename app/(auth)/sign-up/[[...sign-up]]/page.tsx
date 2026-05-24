import { SignUp } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { isDemoMode } from "@/lib/runtime-config";

export default function SignUpPage() {
  if (isDemoMode()) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <SignUp
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-zinc-900 border-zinc-800",
          },
        }}
      />
    </div>
  );
}
