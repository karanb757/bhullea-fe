import { z } from "zod";
import { sendSellerEmail } from "@/lib/email";
import { bulkOrderSchema } from "@/lib/validations/order";

export async function POST(request: Request) {
  const parsed = bulkOrderSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { success: false, message: "Please check your details and try again.", errors: z.flattenError(parsed.error) },
      { status: 400 },
    );
  }
  const data = parsed.data;

  try {
    await sendSellerEmail(`Bulk enquiry from ${data.company}`, [
      ["Company", data.company],
      ["Contact", data.name],
      ["Phone", data.phone],
      ["City", data.city],
      ["Bottles", data.quantity],
      ["Message", data.message || "-"],
    ]);
  } catch (error) {
    console.error("Bulk enquiry error:", error);
    return Response.json(
      { success: false, message: "Your enquiry was not sent. Please email business@bhullea.com instead." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}
