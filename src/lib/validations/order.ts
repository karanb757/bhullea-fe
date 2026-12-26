import { z } from "zod";

const text = (label: string, max = 100) =>
  z.string().trim().min(2, `Please enter your ${label}`).max(max, `Please shorten your ${label}`);

const phone = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s-]/g, ""))
  .pipe(z.string().regex(/^(\+91|0)?[6-9]\d{9}$/, "Please enter a 10-digit Indian mobile number"));

const email = z.string().trim().max(100).pipe(z.email("Please enter a valid email address"));

export const orderSchema = z.object({
  name: text("name", 60),
  phone,
  email,
  address: text("address", 300),
  city: text("city", 60),
  pincode: z.string().trim().regex(/^\d{6}$/, "Please enter a 6-digit PIN code"),
  items: z
    .array(z.object({ id: z.string(), sets: z.number().int().min(1).max(99) }))
    .min(1, "Your cart is empty")
    .max(20),
});

export const bulkOrderSchema = z.object({
  company: text("company name"),
  name: text("name", 60),
  phone,
  city: text("city", 60),
  quantity: z
    .string()
    .trim()
    .regex(/^[1-9]\d{0,6}$/, "Please enter the number of bottles"),
  message: z.string().trim().max(1000, "Please shorten your message"),
});
