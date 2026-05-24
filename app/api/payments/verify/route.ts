import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth-session";
import { completeDemoPayment } from "@/lib/demo-db";
import { prisma } from "@/lib/prisma";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { isDemoMode } from "@/lib/runtime-config";
import { requireDbUser } from "@/lib/user";
import { verifyPaymentSchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const clerkId = await getSessionUserId();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ip = getClientIp(req);
    const userLimit = rateLimit(`verify:user:${clerkId}`, {
      limit: 10,
      windowMs: 60_000,
    });
    const ipLimit = rateLimit(`verify:ip:${ip}`, { limit: 25, windowMs: 60_000 });
    if (!userLimit.success || !ipLimit.success) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await req.json();
    const parsed = verifyPaymentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payment data" }, { status: 400 });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      parsed.data;

    const user = await requireDbUser();

    if (isDemoMode()) {
      const result = completeDemoPayment(
        razorpay_order_id,
        razorpay_payment_id || `demo_pay_${Date.now()}`
      );
      if (!result) {
        return NextResponse.json({ error: "Payment not found" }, { status: 404 });
      }
      return NextResponse.json({
        success: true,
        creditsAdded: result.creditsAdded,
        demo: true,
      });
    }

    const isValid = verifyPaymentSignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isValid) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId: razorpay_order_id },
    });

    if (!payment || payment.userId !== user.id) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    if (payment.status === "COMPLETED") {
      return NextResponse.json({
        message: "Payment already processed",
        creditsAdded: 0,
      });
    }

    const existingPayment = await prisma.payment.findUnique({
      where: { razorpayPaymentId: razorpay_payment_id },
    });

    if (existingPayment && existingPayment.id !== payment.id) {
      return NextResponse.json(
        { error: "Duplicate payment verification" },
        { status: 409 }
      );
    }

    await prisma.$transaction(async (tx) => {
      await tx.payment.update({
        where: { id: payment.id },
        data: {
          status: "COMPLETED",
          razorpayPaymentId: razorpay_payment_id,
        },
      });

      await tx.user.update({
        where: { id: user.id },
        data: { credits: { increment: payment.credits } },
      });
    });

    return NextResponse.json({
      success: true,
      creditsAdded: payment.credits,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("[verify-payment]", error);
    return NextResponse.json(
      { error: "Payment verification failed" },
      { status: 500 }
    );
  }
}
