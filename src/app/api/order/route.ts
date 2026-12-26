import { z } from "zod";
import { formatPrice, products } from "@/data/products";
import { sendSellerEmail } from "@/lib/email";
import { orderSchema } from "@/lib/validations/order";

const invalid = (message: string, errors?: unknown) => Response.json({ success: false, message, errors }, { status: 400 });

export async function POST(request: Request) {
  const parsed = orderSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return invalid("Please check your details and try again.", z.flattenError(parsed.error));
  const { items, ...customer } = parsed.data;

  // Prices always come from the server's own list, never from the browser.
  const lines = items.map(({ id, sets }) => ({ product: products.find((p) => p.id === id), sets }));
  if (lines.some((line) => !line.product)) return invalid("Your cart has an item we no longer sell.");
  const total = lines.reduce((sum, { product, sets }) => sum + product!.price * sets, 0);

  try {
    await sendSellerEmail(
      `Order request from ${customer.name}`,
      [
        ["Name", customer.name],
        ["Phone", customer.phone],
        ["Email", customer.email],
        ["Address", `${customer.address}, ${customer.city} ${customer.pincode}`],
        ["Items", lines.map(({ product, sets }) => `${sets} × ${product!.name} = ${formatPrice(product!.price * sets)}`).join("\n")],
        ["Total", formatPrice(total)],
      ],
      customer.email,
    );
  } catch (error) {
    console.error("Order request error:", error);
    return Response.json(
      { success: false, message: "Your request was not sent. Please email business@bhullea.com instead." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}
