import { PaymentButton } from "@/components/dashboard/payment-button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CREDITS_PER_LEAD,
  STARTER_PACK_CREDITS,
  STARTER_PACK_PRICE_INR,
} from "@/lib/constants";
import { formatDate, formatINR } from "@/lib/utils";
import { getOrCreateDbUser } from "@/lib/user";
import { listPayments } from "@/lib/data";

export const metadata = {
  title: "Billing",
};

export default async function BillingPage() {
  const user = await getOrCreateDbUser();
  if (!user) return null;

  const payments = await listPayments(user.id, 20);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-50">Billing</h1>
        <p className="mt-1 text-zinc-400">
          Purchase credits and view your payment history.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-violet-500/20">
          <CardHeader>
            <CardTitle>Starter Pack</CardTitle>
            <CardDescription>
              {STARTER_PACK_CREDITS} credits · ~{Math.floor(STARTER_PACK_CREDITS / CREDITS_PER_LEAD)} leads
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-3xl font-bold">₹{STARTER_PACK_PRICE_INR}</p>
            <p className="text-sm text-zinc-500">
              {CREDITS_PER_LEAD} credits per successful lead
            </p>
            <p className="text-sm text-zinc-400">
              Free leads:{" "}
              <span className="font-semibold text-zinc-100">
                {user.freeLeadsRemaining}
              </span>
              {" · "}
              Credits:{" "}
              <span className="font-semibold text-zinc-100">{user.credits}</span>
            </p>
            <PaymentButton />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How credits work</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-zinc-400">
            <p>• New users get 10 free leads (used before paid credits).</p>
            <p>• Credits are added instantly after successful payment.</p>
            <p>• Each paid lead costs {CREDITS_PER_LEAD} credits after free trial.</p>
            <p>• A successful lead includes business name plus phone, website, or email.</p>
            <p>• Failed or empty results are not charged.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment history</CardTitle>
          <CardDescription>Your recent transactions</CardDescription>
        </CardHeader>
        <CardContent>
          {payments.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500">
              No payments yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="border-b border-zinc-800 text-zinc-400">
                  <tr>
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 font-medium">Amount</th>
                    <th className="pb-3 font-medium">Credits</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {payments.map((payment) => (
                    <tr key={payment.id}>
                      <td className="py-3 text-zinc-300">
                        {formatDate(payment.createdAt)}
                      </td>
                      <td className="py-3 text-zinc-300">
                        {formatINR(payment.amount)}
                      </td>
                      <td className="py-3 text-zinc-300">+{payment.credits}</td>
                      <td className="py-3">
                        <Badge
                          variant={
                            payment.status === "COMPLETED" ? "success" : "warning"
                          }
                        >
                          {payment.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
