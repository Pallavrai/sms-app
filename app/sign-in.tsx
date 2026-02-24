import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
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

export default function SignInScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async () => {
    if (phone.trim().length < 6) {
      setError("Please enter a valid phone number.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send OTP.");
      // Pass phone & demo otp to otp screen via query params
      router.push({
        pathname: "/otp" as any,
        params: { phone: phone.trim(), demoOtp: data.otp ?? "" },
      });
    } catch (e: any) {
      setError(e.message ?? "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0D0D0F" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View
          style={{ flex: 1, justifyContent: "center", paddingHorizontal: 28 }}
        >
          {/* Logo / Icon */}
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              backgroundColor: "#1F2937",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 32,
              borderWidth: 1,
              borderColor: "#374151",
            }}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={32}
              color="#3B82F6"
            />
          </View>

          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 28,
              fontWeight: "700",
              letterSpacing: -0.5,
            }}
          >
            Welcome back
          </Text>
          <Text
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 14,
              marginTop: 8,
              lineHeight: 20,
            }}
          >
            Enter your phone number to receive a{"\n"}one-time verification
            code.
          </Text>

          {/* Phone input */}
          <View style={{ marginTop: 40 }}>
            <Text
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 11,
                fontWeight: "600",
                letterSpacing: 1,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Phone Number
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#1A1A1E",
                borderRadius: 14,
                borderWidth: 1,
                borderColor: error ? "#EF4444" : "#2A2A2E",
                paddingHorizontal: 16,
                height: 56,
              }}
            >
              <Ionicons
                name="call-outline"
                size={18}
                color="rgba(255,255,255,0.35)"
                style={{ marginRight: 10 }}
              />
              <TextInput
                value={phone}
                onChangeText={(t) => {
                  setPhone(t);
                  setError("");
                }}
                placeholder="xxx-xxx-xx-xxx"
                placeholderTextColor="rgba(255,255,255,0.2)"
                keyboardType="phone-pad"
                style={{
                  flex: 1,
                  color: "#FFFFFF",
                  fontSize: 16,
                  letterSpacing: 0.5,
                }}
                returnKeyType="send"
                onSubmitEditing={handleSend}
              />
            </View>
            {error ? (
              <Text style={{ color: "#EF4444", fontSize: 12, marginTop: 8 }}>
                {error}
              </Text>
            ) : null}
          </View>

          {/* Continue button */}
          <Pressable
            onPress={handleSend}
            disabled={loading}
            style={({ pressed }) => ({
              marginTop: 24,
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
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 16,
                    fontWeight: "600",
                    marginRight: 8,
                  }}
                >
                  Continue
                </Text>
                <Ionicons name="arrow-forward" size={18} color="#fff" />
              </>
            )}
          </Pressable>

          <Text
            style={{
              color: "rgba(255,255,255,0.25)",
              fontSize: 12,
              textAlign: "center",
              marginTop: 24,
              lineHeight: 18,
            }}
          >
            By continuing you agree to our Terms of Service{"\n"}and Privacy
            Policy.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
