import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, ScrollView, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const settingsItems = [
  {
    icon: "mic-outline" as const,
    title: "Voice control",
    subtitle: "All family",
    hasToggle: true,
  },
  {
    icon: "timer-outline" as const,
    title: "Timer",
    subtitle: "14:00 - 18:00 | Mon - Fri",
    hasToggle: false,
  },
  {
    icon: "notifications-outline" as const,
    title: "Notifications",
    subtitle: "Enabled for all devices",
    hasToggle: true,
  },
  {
    icon: "shield-outline" as const,
    title: "Security",
    subtitle: "Armed - Home mode",
    hasToggle: true,
  },
  {
    icon: "people-outline" as const,
    title: "Family members",
    subtitle: "4 members",
    hasToggle: false,
  },
  {
    icon: "color-palette-outline" as const,
    title: "Appearance",
    subtitle: "Dark mode",
    hasToggle: false,
  },
];

export default function SettingsScreen() {
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    "Voice control": true,
    Notifications: true,
    Security: true,
  });

  return (
    <SafeAreaView className="flex-1 bg-dark-bg">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <Text className="text-white text-2xl font-bold">Settings</Text>
        </View>

        {/* Profile card */}
        <Pressable className="mx-5 mt-4 bg-dark-card2 rounded-3xl p-5 flex-row items-center">
          <View className="w-14 h-14 rounded-full bg-dark-card items-center justify-center mr-4">
            <Ionicons name="person" size={28} color="rgba(255,255,255,0.6)" />
          </View>
          <View className="flex-1">
            <Text className="text-white text-lg font-semibold">Pallav</Text>
            <Text className="text-white/40 text-sm">Home admin</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="rgba(255,255,255,0.3)"
          />
        </Pressable>

        {/* Settings List */}
        <View className="px-5 mt-6">
          {settingsItems.map((item, i) => (
            <Pressable
              key={i}
              className="bg-dark-card2 rounded-2xl p-4 mb-3 flex-row items-center"
            >
              <View className="w-10 h-10 rounded-full bg-dark-card items-center justify-center mr-3">
                <Ionicons
                  name={item.icon}
                  size={20}
                  color="rgba(255,255,255,0.6)"
                />
              </View>
              <View className="flex-1">
                <Text className="text-white text-[15px] font-medium">
                  {item.title}
                </Text>
                <Text className="text-white/40 text-xs mt-0.5">
                  {item.subtitle}
                </Text>
              </View>
              {item.hasToggle ? (
                <Switch
                  value={toggles[item.title] ?? false}
                  onValueChange={(val) =>
                    setToggles((prev) => ({ ...prev, [item.title]: val }))
                  }
                  trackColor={{ false: "#3A3A3E", true: "#3B82F6" }}
                  thumbColor="white"
                />
              ) : (
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="rgba(255,255,255,0.3)"
                />
              )}
            </Pressable>
          ))}
        </View>

        {/* Add new device  */}
        <Pressable className="mx-5 mt-2 bg-dark-card2 rounded-2xl p-4 flex-row items-center justify-center mb-8">
          <Ionicons name="add-circle-outline" size={20} color="#3B82F6" />
          <Text className="text-accent-blue text-sm font-medium ml-2">
            Add a new device
          </Text>
        </Pressable>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
