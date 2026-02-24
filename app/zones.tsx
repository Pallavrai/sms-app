import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  PermissionsAndroid,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { MobileSms } from "react-native-mobile-sms";
import { SafeAreaView } from "react-native-safe-area-context";

type Zone = {
  id: string;
  name: string;
  description: string;
  active: boolean;
};

const STATUS_COLOR = {
  active: "#22C55E",
  inactive: "rgba(255,255,255,0.25)",
};

export default function ZonesScreen() {
  const router = useRouter();

  const [destinationNumber, setDestinationNumber] = useState("");
  const [showDestinationModal, setShowDestinationModal] = useState(false);
  const [tempDestination, setTempDestination] = useState("");
  const [zones, setZones] = useState<Zone[]>([]);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [loading, setLoading] = useState(true);
  const [smsLoading, setSmsLoading] = useState<
    "activate" | "deactivate" | null
  >(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/zones");
        const data = await res.json();
        const mapped: Zone[] = (data.zones ?? []).map((z: any) => ({
          ...z,
          active: false,
        }));
        setZones(mapped);
        if (mapped.length > 0) setSelectedZone(mapped[0]);
      } catch {
        setError("Failed to load zones.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // ── SMS sender ───────────────────────────────────────────────────────────────
  const sendSmsCommand = async (action: "ACTIVATE" | "DEACTIVATE") => {
    if (!selectedZone) return;

    // Check platform — react-native-mobile-sms only supports Android
    if (Platform.OS !== "android") {
      Alert.alert(
        "Not Supported",
        "Direct SMS sending is only supported on Android.",
      );
      return;
    }

    // Request runtime SEND_SMS permission
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.SEND_SMS,
        {
          title: "SMS Permission",
          message:
            "This app needs permission to send SMS messages for zone control.",
          buttonPositive: "Allow",
          buttonNegative: "Deny",
        },
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert(
          "Permission Denied",
          "Please allow restricted permissions in Settings to send SMS commands.",
        );
        return;
      }
    } catch {
      Alert.alert("Permission Error", "Failed to request SMS permission.");
      return;
    }

    const message = `${action} ${selectedZone.name.toUpperCase()}`;

    if (!destinationNumber || destinationNumber.trim().length < 6) {
      Alert.alert(
        "Destination Not Set",
        "Please tap the settings icon (top-right) to set the destination phone number.",
      );
      return;
    }

    setSmsLoading(action === "ACTIVATE" ? "activate" : "deactivate");
    try {
      await (MobileSms as any).sendDirectSms(destinationNumber, message);
      console.log("SMS sent successfully:", message, "→", destinationNumber);

      // Update local zone state
      setZones((prev) =>
        prev.map((z) =>
          z.id === selectedZone.id
            ? { ...z, active: action === "ACTIVATE" }
            : z,
        ),
      );
      setSelectedZone((prev) =>
        prev ? { ...prev, active: action === "ACTIVATE" } : prev,
      );
    } catch (e: any) {
      console.log("SMS error:", e);
      Alert.alert("SMS Error", e?.message ?? "Could not send SMS.");
    } finally {
      setSmsLoading(null);
    }
  };

  const handleActivate = () => sendSmsCommand("ACTIVATE");
  const handleDeactivate = () => sendSmsCommand("DEACTIVATE");

  const promptForDestinationNumber = () => {
    setTempDestination(destinationNumber);
    setShowDestinationModal(true);
  };

  const saveDestinationNumber = () => {
    if (tempDestination.trim().length > 0) {
      setDestinationNumber(tempDestination.trim());
    }
    setShowDestinationModal(false);
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0D0D0F" }}>
      {/* Header */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 12,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View>
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: "700",
              letterSpacing: -0.4,
            }}
          >
            Zone Control
          </Text>
          <Text
            style={{
              color: "rgba(255,255,255,0.4)",
              fontSize: 13,
              marginTop: 2,
            }}
          >
            Select a zone to manage
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Pressable
            onPress={promptForDestinationNumber}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "#1A1A1E",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name="settings-outline"
              size={20}
              color="rgba(255,255,255,0.5)"
            />
          </Pressable>
          <Pressable
            onPress={() => router.replace("/sign-in" as any)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "#1A1A1E",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color="rgba(255,255,255,0.5)"
            />
          </Pressable>
        </View>
      </View>

      {loading ? (
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <ActivityIndicator color="#3B82F6" size="large" />
          <Text style={{ color: "rgba(255,255,255,0.4)", marginTop: 12 }}>
            Loading zones…
          </Text>
        </View>
      ) : error ? (
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 32,
          }}
        >
          <Ionicons name="warning-outline" size={40} color="#EF4444" />
          <Text
            style={{
              color: "#EF4444",
              fontSize: 15,
              marginTop: 12,
              textAlign: "center",
            }}
          >
            {error}
          </Text>
        </View>
      ) : (
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <View style={{ paddingHorizontal: 20, marginTop: 8 }}>
            <Text
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 11,
                fontWeight: "600",
                letterSpacing: 1.2,
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Zones
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 10 }}
            >
              {zones.map((zone) => {
                const isSelected = selectedZone?.id === zone.id;
                return (
                  <Pressable
                    key={zone.id}
                    onPress={() => setSelectedZone(zone)}
                    style={({ pressed }) => ({
                      paddingHorizontal: 18,
                      paddingVertical: 12,
                      borderRadius: 14,
                      backgroundColor: isSelected ? "#1E3A5F" : "#1A1A1E",
                      borderWidth: 1.5,
                      borderColor: isSelected
                        ? "#3B82F6"
                        : zone.active
                          ? "rgba(34,197,94,0.3)"
                          : "#2A2A2E",
                      opacity: pressed ? 0.8 : 1,
                      minWidth: 120,
                    })}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: 6,
                      }}
                    >
                      {/* Status dot */}
                      <View
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: 4,
                          backgroundColor: zone.active
                            ? STATUS_COLOR.active
                            : STATUS_COLOR.inactive,
                          marginRight: 7,
                        }}
                      />
                      <Text
                        style={{
                          color: isSelected
                            ? "#FFFFFF"
                            : "rgba(255,255,255,0.7)",
                          fontSize: 13,
                          fontWeight: "600",
                        }}
                      >
                        {zone.name}
                      </Text>
                    </View>
                    <Text
                      style={{
                        color: zone.active
                          ? "#22C55E"
                          : "rgba(255,255,255,0.3)",
                        fontSize: 10,
                        fontWeight: "500",
                      }}
                    >
                      {zone.active ? "Active" : "Inactive"}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {/* ── Selected Zone Detail ──────────────────────────────────── */}
          {selectedZone && (
            <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
              {/* Card */}
              <View
                style={{
                  backgroundColor: "#1A1A1E",
                  borderRadius: 20,
                  padding: 22,
                  borderWidth: 1,
                  borderColor: selectedZone.active
                    ? "rgba(34,197,94,0.25)"
                    : "#2A2A2E",
                }}
              >
                {/* Zone header */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <View
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      backgroundColor: selectedZone.active
                        ? "rgba(34,197,94,0.12)"
                        : "#242428",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 14,
                      borderWidth: 1,
                      borderColor: selectedZone.active
                        ? "rgba(34,197,94,0.3)"
                        : "#2A2A2E",
                    }}
                  >
                    <Ionicons
                      name={
                        selectedZone.active
                          ? "radio-button-on"
                          : "radio-button-off"
                      }
                      size={24}
                      color={
                        selectedZone.active
                          ? "#22C55E"
                          : "rgba(255,255,255,0.4)"
                      }
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        color: "#FFFFFF",
                        fontSize: 18,
                        fontWeight: "700",
                        letterSpacing: -0.3,
                      }}
                    >
                      {selectedZone.name}
                    </Text>
                    <Text
                      style={{
                        color: "rgba(255,255,255,0.4)",
                        fontSize: 12,
                        marginTop: 3,
                      }}
                    >
                      {selectedZone.description}
                    </Text>
                  </View>
                  {/* Status badge */}
                  <View
                    style={{
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderRadius: 8,
                      backgroundColor: selectedZone.active
                        ? "rgba(34,197,94,0.12)"
                        : "rgba(255,255,255,0.06)",
                    }}
                  >
                    <Text
                      style={{
                        color: selectedZone.active
                          ? "#22C55E"
                          : "rgba(255,255,255,0.3)",
                        fontSize: 11,
                        fontWeight: "600",
                      }}
                    >
                      {selectedZone.active ? "ON" : "OFF"}
                    </Text>
                  </View>
                </View>

                {/* Divider */}
                <View
                  style={{
                    height: 1,
                    backgroundColor: "#2A2A2E",
                    marginBottom: 20,
                  }}
                />

                {/* Command preview */}
                <View
                  style={{
                    backgroundColor: "#0D0D0F",
                    borderRadius: 10,
                    padding: 12,
                    marginBottom: 20,
                  }}
                >
                  <Text
                    style={{
                      color: "rgba(255,255,255,0.3)",
                      fontSize: 10,
                      fontWeight: "600",
                      letterSpacing: 1,
                      textTransform: "uppercase",
                      marginBottom: 8,
                    }}
                  >
                    SMS Command Preview
                  </Text>
                  <View style={{ flexDirection: "row", gap: 10 }}>
                    <View
                      style={{
                        flex: 1,
                        backgroundColor: "#162032",
                        borderRadius: 8,
                        padding: 10,
                        borderWidth: 1,
                        borderColor: "#1E3A5F",
                      }}
                    >
                      <Text
                        style={{
                          color: "#3B82F6",
                          fontSize: 11,
                          fontWeight: "700",
                          fontFamily: "monospace",
                        }}
                      >
                        ACTIVATE {selectedZone.name.toUpperCase()}
                      </Text>
                    </View>
                    <View
                      style={{
                        flex: 1,
                        backgroundColor: "#1A0D0D",
                        borderRadius: 8,
                        padding: 10,
                        borderWidth: 1,
                        borderColor: "#3F1515",
                      }}
                    >
                      <Text
                        style={{
                          color: "#EF4444",
                          fontSize: 11,
                          fontWeight: "700",
                          fontFamily: "monospace",
                        }}
                      >
                        DEACTIVATE {selectedZone.name.toUpperCase()}
                      </Text>
                    </View>
                  </View>
                  <Text
                    style={{
                      color: "rgba(255,255,255,0.2)",
                      fontSize: 10,
                      marginTop: 8,
                    }}
                  >
                    → Sending to {destinationNumber || "Not set"}
                  </Text>
                </View>

                {/* Action Buttons */}
                <View style={{ flexDirection: "row", gap: 12 }}>
                  {/* Activate */}
                  <Pressable
                    onPress={handleActivate}
                    disabled={smsLoading !== null || selectedZone.active}
                    style={({ pressed }) => ({
                      flex: 1,
                      height: 52,
                      borderRadius: 14,
                      backgroundColor: selectedZone.active
                        ? "#1A2E1A"
                        : pressed
                          ? "#16A34A"
                          : "#22C55E",
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "row",
                      opacity:
                        smsLoading !== null || selectedZone.active ? 0.5 : 1,
                      borderWidth: 1,
                      borderColor: selectedZone.active
                        ? "#22C55E"
                        : "transparent",
                    })}
                  >
                    {smsLoading === "activate" ? (
                      <ActivityIndicator color="#fff" size="small" />
                    ) : (
                      <>
                        <Ionicons
                          name="power"
                          size={16}
                          color={selectedZone.active ? "#22C55E" : "#fff"}
                          style={{ marginRight: 6 }}
                        />
                        <Text
                          style={{
                            color: selectedZone.active ? "#22C55E" : "#fff",
                            fontSize: 14,
                            fontWeight: "700",
                          }}
                        >
                          {selectedZone.active ? "Active" : "Activate"}
                        </Text>
                      </>
                    )}
                  </Pressable>

                  {/* Deactivate */}
                  <Pressable
                    onPress={handleDeactivate}
                    disabled={smsLoading !== null || !selectedZone.active}
                    style={({ pressed }) => ({
                      flex: 1,
                      height: 52,
                      borderRadius: 14,
                      backgroundColor: !selectedZone.active
                        ? "#1A1A1E"
                        : pressed
                          ? "#B91C1C"
                          : "#EF4444",
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "row",
                      opacity:
                        smsLoading !== null || !selectedZone.active ? 0.5 : 1,
                      borderWidth: 1,
                      borderColor: !selectedZone.active
                        ? "#2A2A2E"
                        : "transparent",
                    })}
                  >
                    {smsLoading === "deactivate" ? (
                      <ActivityIndicator color="#fff" size="small" />
                    ) : (
                      <>
                        <Ionicons
                          name="power-outline"
                          size={16}
                          color={
                            !selectedZone.active
                              ? "rgba(255,255,255,0.3)"
                              : "#fff"
                          }
                          style={{ marginRight: 6 }}
                        />
                        <Text
                          style={{
                            color: !selectedZone.active
                              ? "rgba(255,255,255,0.3)"
                              : "#fff",
                            fontSize: 14,
                            fontWeight: "700",
                          }}
                        >
                          Deactivate
                        </Text>
                      </>
                    )}
                  </Pressable>
                </View>
              </View>

              {/* ── All Zones Overview ──────────────────────────────── */}
              <Text
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: 11,
                  fontWeight: "600",
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                  marginTop: 32,
                  marginBottom: 12,
                }}
              >
                All Zones
              </Text>
              {zones.map((zone) => (
                <Pressable
                  key={zone.id}
                  onPress={() => setSelectedZone(zone)}
                  style={({ pressed }) => ({
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor:
                      selectedZone?.id === zone.id ? "#1E3A5F" : "#1A1A1E",
                    borderRadius: 14,
                    padding: 16,
                    marginBottom: 10,
                    borderWidth: 1,
                    borderColor:
                      selectedZone?.id === zone.id ? "#3B82F6" : "#2A2A2E",
                    opacity: pressed ? 0.8 : 1,
                  })}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: zone.active ? "#22C55E" : "#2A2A2E",
                      marginRight: 14,
                    }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        color: "#FFFFFF",
                        fontSize: 14,
                        fontWeight: "600",
                      }}
                    >
                      {zone.name}
                    </Text>
                    <Text
                      style={{
                        color: "rgba(255,255,255,0.35)",
                        fontSize: 12,
                        marginTop: 2,
                      }}
                    >
                      {zone.description}
                    </Text>
                  </View>
                  <View
                    style={{
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 7,
                      backgroundColor: zone.active
                        ? "rgba(34,197,94,0.1)"
                        : "rgba(255,255,255,0.04)",
                    }}
                  >
                    <Text
                      style={{
                        color: zone.active
                          ? "#22C55E"
                          : "rgba(255,255,255,0.25)",
                        fontSize: 11,
                        fontWeight: "600",
                      }}
                    >
                      {zone.active ? "ON" : "OFF"}
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={14}
                    color="rgba(255,255,255,0.2)"
                    style={{ marginLeft: 8 }}
                  />
                </Pressable>
              ))}
            </View>
          )}

          <View style={{ height: 40 }} />
        </ScrollView>
      )}

      <Modal
        visible={showDestinationModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDestinationModal(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.7)",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
          }}
        >
          <View
            style={{
              backgroundColor: "#1A1A1E",
              borderRadius: 16,
              padding: 24,
              width: "100%",
              maxWidth: 400,
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 20,
                fontWeight: "600",
                marginBottom: 8,
              }}
            >
              Destination Number
            </Text>
            <Text
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: 14,
                marginBottom: 20,
              }}
            >
              Enter the phone number to send SMS commands to
            </Text>
            <TextInput
              value={tempDestination}
              onChangeText={setTempDestination}
              placeholder="+1234567890"
              placeholderTextColor="rgba(255,255,255,0.3)"
              keyboardType="phone-pad"
              style={{
                backgroundColor: "#0D0D0F",
                borderRadius: 12,
                padding: 14,
                color: "#FFFFFF",
                fontSize: 16,
                marginBottom: 24,
              }}
            />
            <View style={{ flexDirection: "row", gap: 12, justifyContent: "flex-end" }}>
              <Pressable
                onPress={() => setShowDestinationModal(false)}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 20,
                  borderRadius: 8,
                }}
              >
                <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 16 }}>
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={saveDestinationNumber}
                style={{
                  backgroundColor: "#3B82F6",
                  paddingVertical: 12,
                  paddingHorizontal: 20,
                  borderRadius: 8,
                }}
              >
                <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
                  Save
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
