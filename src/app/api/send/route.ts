/**
 * Contact form API (POST /api/send)
 * - Validates the form fields with zod
 * - Emails the message to Avery through Resend (needs RESEND_API_KEY)
 */




// ---------------------------------
// Imports
// ---------------------------------

// Email
import { Resend } from "resend";
import { EmailTemplate } from "@/components/email-template";

// Validation
import { z } from "zod";

// Content
import { config } from "@/data/config";




// ---------------------------------
// Constants
// ---------------------------------

const resend = new Resend(process.env.RESEND_API_KEY);

// Form rules (messages shown back to the sender)
const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is invalid!"),
  email: z.string().email({ message: "Email is invalid!" }),
  message: z.string().min(10, "Message is too short!")
});




// ---------------------------------
// POST
// ---------------------------------

/**
 * Sends one contact form message
 * - 400 with the first validation message for bad input
 * - 500 if Resend fails
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json({ error: parsed.error.message }, { status: 400 });
    }

    const { data: sendResult, error: sendError } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [config.email],
      subject: "Contact me from portfolio",
      react: EmailTemplate({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        message: parsed.data.message
      })
    });

    if (sendError) {
      return Response.json({ error: sendError }, { status: 500 });
    }

    return Response.json(sendResult);
  }
  catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}