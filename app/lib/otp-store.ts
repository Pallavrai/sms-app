const globalStore = global as unknown as {
  otpStore: Record<string, { otp: string; expiresAt: number }>;
};

if (!globalStore.otpStore) {
  globalStore.otpStore = {};
}

const otpStore = globalStore.otpStore;

export function createOtp(phone: string, otp: string, expiresInMs: number = 5 * 60 * 1000): void {
  otpStore[phone] = { otp, expiresAt: Date.now() + expiresInMs };
  console.log(`[OTP-STORE] Created OTP for ${phone}: ${otp}, store keys:`, Object.keys(otpStore));
}

export function getOtpRecord(phone: string): { otp: string; expiresAt: number } | undefined {
  const record = otpStore[phone];
  console.log(`[OTP-STORE] Get record for ${phone}:`, record ? `found (${record.otp})` : 'not found', 'store keys:', Object.keys(otpStore));
  return record;
}

export function deleteOtp(phone: string): void {
  delete otpStore[phone];
}

export { otpStore };
