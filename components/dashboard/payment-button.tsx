"use client";

import { useState } from "react";
import { Loader2, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  STARTER_PACK_CREDITS,
  STARTER_PACK_PRICE_INR,
} from "@/lib/constants";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function loadRazorpayScript() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function PaymentButton() {
  const [loading, setLoading] = useState(false);

  async function handlePurchase() {
    setLoading(true);

    try {
      const orderRes = await fetch("/api/payments/create-order", {
        method: "POST",
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        toast.error(orderData.error ?? "Could not create order");
        return;
      }

      if (orderData.demo) {
        const verifyRes = await fetch("/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: orderData.orderId,
            razorpay_payment_id: `demo_payment_${Date.now()}`,
            razorpay_signature: "demo",
          }),
        });
        const verifyData = await verifyRes.json();
        if (verifyRes.ok) {
          toast.success(`${verifyData.creditsAdded} credits added (demo)!`);
          window.location.reload();
        } else {
          toast.error(verifyData.error ?? "Demo payment failed");
        }
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded) {
        toast.error("Failed to load payment gateway");
        return;
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "GrowthBeamAI",
        description: `Starter Pack — ${STARTER_PACK_CREDITS} credits`,
        order_id: orderData.orderId,
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();

          if (verifyRes.ok) {
            toast.success(`${verifyData.creditsAdded} credits added!`);
            window.location.reload();
          } else {
            toast.error(verifyData.error ?? "Payment verification failed");
          }
        },
        theme: { color: "#7c3aed" },
      };

      const razorpay = new window.Razorpay!(options);
      razorpay.open();
    } catch {
      toast.error("Payment failed to initialize");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button onClick={handlePurchase} disabled={loading} size="lg">
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Zap className="h-4 w-4" />
      )}
      Buy Starter Pack — ₹{STARTER_PACK_PRICE_INR}
    </Button>
  );
}
