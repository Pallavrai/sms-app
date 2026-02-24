import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const OTP_LENGTH = 6;

export default function OTPScreen() {
  const router = useRouter();
  const { phone, demoOtp } = useLocalSearchParams<{
    phone: string;
    demoOtp?: string;
  }>();

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendCountdown, setResendCountdown] = useState(30);

  const inputs = useRef<(TextInput | null)[]>([]);

  // Countdown timer for resend
  useEffect(() => {
    if (resendCountdown <= 0) return;
    const t = setTimeout(() => setResendCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCountdown]);

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, "").slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setError("");
    if (digit && index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
    // Auto-submit when all digits filled
    if (digit && index === OTP_LENGTH - 1) {
      const filled = [...next];
      if (filled.every((d) => d !== "")) {
        verifyOtp(filled.join(""));
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const verifyOtp = async (code?: string) => {
    const otpCode = code ?? otp.join("");
    if (otpCode.length < OTP_LENGTH) {
      setError("Please enter the complete 6-digit code.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp: otpCode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Verification failed.");
      router.replace("/zones" as any);
    } catch (e: any) {
      setError(e.message ?? "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setOtp(Array(OTP_LENGTH).fill(""));
    setError("");
    setResendCountdown(30);
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });
    inputs.current[0]?.focus();
  };

  const maskedPhone = phone
    ? phone.replace(/(\d{3})\d+(\d{3})/, "$1****$2")
    : "your phone";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0D0D0F" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Back button */}
        <Pressable
          onPress={() => router.back()}
          style={{
            marginTop: 16,
            marginLeft: 20,
            width: 40,
            height: 40,
            borderRadius: 12,
            backgroundColor: "#1A1A1E",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="arrow-back" size={20} color="white" />
        </Pressable>

        <View
          style={{ flex: 1, justifyContent: "center", paddingHorizontal: 28 }}
        >
          {/* Icon */}
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              backgroundColor: "#162032",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 32,
              borderWidth: 1,
              borderColor: "#1E3A5F",
            }}
          >
            <Ionicons name="chatbubble-ellipses-outline" size={30} color="#3B82F6" />
          </View>

          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 28,
              fontWeight: "700",
              letterSpacing: -0.5,
            }}
          >
            Verify OTP
          </Text>
          <Text
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 14,
              marginTop: 8,
              lineHeight: 20,
            }}
          >
            We sent a 6-digit code to{"\n"}
            <Text style={{ color: "rgba(255,255,255,0.75)", fontWeight: "600" }}>
              {maskedPhone}
            </Text>
          </Text>

          {/* Demo hint */}
          {demoOtp ? (
            <View
              style={{
                marginTop: 16,
                paddingHorizontal: 14,
                paddingVertical: 10,
                backgroundColor: "#162032",
                borderRadius: 10,
                borderWidth: 1,
                borderColor: "#1E3A5F",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Ionicons
                name="information-circle-outline"
                size={16}
                color="#3B82F6"
                style={{ marginRight: 8 }}
              />
              <Text style={{ color: "#3B82F6", fontSize: 12 }}>
                Demo OTP: <Text style={{ fontWeight: "700" }}>{demoOtp}</Text>
              </Text>
            </View>
          ) : null}

          {/* OTP Boxes */}
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              marginTop: 40,
              justifyContent: "center",
            }}
          >
            {otp.map((digit, i) => (
              <TextInput
                key={i}
                ref={(r) => {
                  inputs.current[i] = r;
                }}
                value={digit}
                onChangeText={(t) => handleChange(t, i)}
                onKeyPress={(e) => handleKeyPress(e, i)}
                keyboardType="number-pad"
                maxLength={1}
                style={{
                  width: 46,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: "#1A1A1E",
                  borderWidth: 1.5,
                  borderColor:
                    error
                      ? "#EF4444"
                      : digit
                      ? "#3B82F6"
                      : "#2A2A2E",
                  color: "#FFFFFF",
                  fontSize: 22,
                  fontWeight: "700",
                  textAlign: "center",
                }}
                selectionColor="#3B82F6"
              />
            ))}
          </View>

          {error ? (
            <Text
              style={{
                color: "#EF4444",
                fontSize: 12,
                marginTop: 12,
                textAlign: "center",
              }}
            >
              {error}
            </Text>
          ) : null}

          {/* Verify button */}
          <Pressable
            onPress={() => verifyOtp()}
            disabled={loading}
            style={({ pressed }) => ({
              marginTop: 32,
              height: 56,
              borderRadius: 14,
              backgroundColor: pressed ? "#2563EB" : "#3B82F6",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "row",
              opacity: loading ? 0.7 : 1,
            })}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={20}
                  color="#fff"
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}
                >
                  Verify &amp; Continue
                </Text>
              </>
            )}
          </Pressable>

          {/* Resend */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 20,
            }}
          >
            <Text style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>
              Didn't receive the code?{" "}
            </Text>
            {resendCountdown > 0 ? (
              <Text style={{ color: "rgba(255,255,255,0.35)", fontSize: 13 }}>
                Resend in {resendCountdown}s
              </Text>
            ) : (
              <Pressable onPress={handleResend}>
                <Text
                  style={{
                    color: "#3B82F6",
                    fontSize: 13,
                    fontWeight: "600",
                  }}
                >
                  Resend OTP
                </Text>
              </Pressable>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
