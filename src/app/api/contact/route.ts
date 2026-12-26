import { z } from "zod";
import { sendContactEmail } from "@/lib/email";
import { contactFormSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  const parsed = contactFormSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { success: false, message: "Please check your form and try again.", errors: z.flattenError(parsed.error) },
      { status: 400 },
    );
  }

  try {
    await sendContactEmail(parsed.data);
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json(
      { success: false, message: "Your message was not sent. Please email info@bhullea.com instead." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}
