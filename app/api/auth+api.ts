import { createOtp } from "../lib/otp-store";

export async function POST(request: Request): Promise<Response> {
  const body = await request.json();
  const { phone } = body as { phone?: string };

  if (!phone || phone.trim().length < 6) {
    return Response.json(
      { error: "A valid phone number is required." },
      { status: 400 },
    );
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  createOtp(phone, otp);

  // In a real app you'd send the OTP via SMS gateway here.
  console.log(`[AUTH] OTP for ${phone}: ${otp}`);

  return Response.json({ success: true, otp }); // returning otp for demo
}
