import Razorpay from "razorpay";
import crypto from "crypto";
import {
  STARTER_PACK_CREDITS,
  STARTER_PACK_PRICE_PAISE,
} from "@/lib/constants";

export function getRazorpayClient() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error("Razorpay credentials are not configured");
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

export async function createStarterOrder(receipt: string) {
  const razorpay = getRazorpayClient();

  return razorpay.orders.create({
    amount: STARTER_PACK_PRICE_PAISE,
    currency: "INR",
    receipt,
    notes: {
      pack: "starter",
      credits: String(STARTER_PACK_CREDITS),
    },
  });
}

export function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string
) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return false;

  const body = `${orderId}|${paymentId}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  return expected === signature;
}
