import { NextResponse } from "next/server";
import { contactInquirySchema } from "@/lib/schema";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { ok: false, message: "Invalid JSON payload." },
        { status: 400 },
      );
    }
    throw error;
  }

  const result = contactInquirySchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      { ok: false, message: "Please complete all required inquiry fields." },
      { status: 400 },
    );
  }

  // Integration boundary: connect an email service (e.g. Resend / Nodemailer) or CRM webhook here.
  console.info("Inquiry received", {
    kind: result.data.kind,
    subject: result.data.subject,
    hasBudget: Boolean(result.data.budgetRange),
  });

  return NextResponse.json({
    ok: true,
    status: "logged",
  });
}
