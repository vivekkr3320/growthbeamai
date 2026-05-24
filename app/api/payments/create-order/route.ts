import { NextResponse } from "next/server";
import {
  STARTER_PACK_CREDITS,
  STARTER_PACK_PRICE_PAISE,
} from "@/lib/constants";
import { createPaymentRecord } from "@/lib/data";
import { getSessionUserId } from "@/lib/auth-session";
import { createStarterOrder } from "@/lib/razorpay";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { isDemoMode } from "@/lib/runtime-config";
import { requireDbUser } from "@/lib/user";

export async function POST(req: Request) {
  try {
    const clerkId = await getSessionUserId();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ip = getClientIp(req);
    const userLimit = rateLimit(`payment:user:${clerkId}`, {
      limit: 5,
      windowMs: 60_000,
    });
    const ipLimit = rateLimit(`payment:ip:${ip}`, { limit: 12, windowMs: 60_000 });

    if (!userLimit.success || !ipLimit.success) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const user = await requireDbUser();

    if (isDemoMode()) {
      const orderId = `demo_order_${Date.now()}`;
      await createPaymentRecord({
        userId: user.id,
        razorpayOrderId: orderId,
        amount: STARTER_PACK_PRICE_PAISE,
        credits: STARTER_PACK_CREDITS,
      });
      return NextResponse.json({
        orderId,
        amount: STARTER_PACK_PRICE_PAISE,
        currency: "INR",
        keyId: "demo",
        demo: true,
      });
    }

    const receipt = `starter_${user.id}_${Date.now()}`;
    const order = await createStarterOrder(receipt);

    await createPaymentRecord({
      userId: user.id,
      razorpayOrderId: order.id,
      amount: STARTER_PACK_PRICE_PAISE,
      credits: STARTER_PACK_CREDITS,
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("[create-order]", error);
    return NextResponse.json(
      { error: "Failed to create payment order" },
      { status: 500 }
    );
  }
}
