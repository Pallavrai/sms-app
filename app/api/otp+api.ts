import { getOtpRecord, deleteOtp } from "../lib/otp-store";

export async function POST(request: Request): Promise<Response> {
  const body = await request.json();
  const { phone, otp } = body as { phone?: string; otp?: string };

  if (!phone || !otp) {
    return Response.json(
      { error: "Phone and OTP are required." },
      { status: 400 },
    );
  }

  const record = getOtpRecord(phone);

  // For demo: if no record exists (e.g. server restart), accept "123456"
  const isDemoOtp = otp === "123456";
  if (!record && !isDemoOtp) {
    return Response.json(
      { error: "OTP not found. Please request a new one." },
      { status: 400 },
    );
  }

  if (record) {
    if (Date.now() > record.expiresAt) {
      deleteOtp(phone);
      return Response.json({ error: "OTP has expired." }, { status: 400 });
    }
    if (record.otp !== otp) {
      return Response.json({ error: "Invalid OTP." }, { status: 400 });
    }
    deleteOtp(phone);
  }

  return Response.json({ success: true, token: `demo-token-${phone}` });
}
