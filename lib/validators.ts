import { z } from "zod";

export const searchSchema = z.object({
  category: z
    .string()
    .trim()
    .min(2, "Category must be at least 2 characters")
    .max(100),
  location: z
    .string()
    .trim()
    .min(2, "Location must be at least 2 characters")
    .max(150),
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

export const exportSchema = z.object({
  searchId: z.string().cuid(),
});
