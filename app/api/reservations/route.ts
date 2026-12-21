import { NextResponse } from "next/server";
import { reservationSchema } from "@/lib/schema";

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

  const result = reservationSchema.safeParse(payload);

  if (!result.success) {
    return NextResponse.json(
      { ok: false, message: "Validation failed for reservation request." },
      { status: 400 },
    );
  }

  // Integration boundary: replace with your booking provider / email / database call.
  // Log non-PII booking metadata only.
  console.info("Reservation request received", {
    date: result.data.date,
    time: result.data.time,
    partySize: result.data.partySize,
    hasSpecialRequests: Boolean(result.data.specialRequests),
  });

  return NextResponse.json({
    ok: true,
    status: "pending_confirmation",
  });
}
