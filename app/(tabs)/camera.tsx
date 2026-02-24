import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const notifications = [
  { time: "25.02.2024 - 11:07:26", event: "Motion detected" },
  { time: "25.02.2024 - 10:45:12", event: "Person detected" },
  { time: "25.02.2024 - 09:30:05", event: "Motion detected" },
];

export default function CameraScreen() {
  return (
    <SafeAreaView className="flex-1 bg-dark-bg">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-4 pb-2 flex-row items-center justify-between">
          <Text className="text-white text-2xl font-bold">Camera</Text>
          <Text className="text-white/50 text-sm">Front door</Text>
        </View>

        {/* Camera Feed Placeholder */}
        <View className="mx-5 mt-4 rounded-3xl overflow-hidden bg-dark-card2 h-[280px]">
          <View className="flex-1 items-center justify-center bg-gray-800">
            <Ionicons name="videocam" size={48} color="rgba(255,255,255,0.2)" />
            <Text className="text-white/30 text-sm mt-2">Live Feed</Text>
          </View>
          {/* Live Badge */}
          <View className="absolute top-4 right-4 flex-row items-center bg-red-500 rounded-full px-3 py-1">
            <View className="w-2 h-2 rounded-full bg-white mr-1.5" />
            <Text className="text-white text-xs font-semibold">Live</Text>
          </View>
          {/* Timestamp */}
          <View className="absolute bottom-4 left-4 bg-black/40 rounded-lg px-2 py-1">
            <Text className="text-white/70 text-[10px]">
              25.02.2024 - 11:07:26
            </Text>
          </View>
        </View>

        {/* Camera Controls */}
        <View className="flex-row justify-around mx-5 mt-6">
          <Pressable className="items-center">
            <View className="w-14 h-14 rounded-full bg-dark-card2 items-center justify-center">
              <Ionicons name="camera-outline" size={24} color="white" />
            </View>
            <Text className="text-white/50 text-[10px] mt-2">Screenshot</Text>
          </Pressable>
          <Pressable className="items-center">
            <View className="w-14 h-14 rounded-full bg-dark-card2 items-center justify-center">
              <Ionicons name="mic-outline" size={24} color="white" />
            </View>
            <Text className="text-white/50 text-[10px] mt-2">Voice record</Text>
          </Pressable>
          <Pressable className="items-center">
            <View className="w-14 h-14 rounded-full bg-dark-card2 items-center justify-center">
              <Ionicons name="videocam-outline" size={24} color="white" />
            </View>
            <Text className="text-white/50 text-[10px] mt-2">Video record</Text>
          </Pressable>
          <Pressable className="items-center">
            <View className="w-14 h-14 rounded-full bg-red-500/20 items-center justify-center">
              <Ionicons name="power" size={24} color="#EF4444" />
            </View>
            <Text className="text-white/50 text-[10px] mt-2">Turn off</Text>
          </Pressable>
        </View>

        {/* Last Notifications */}
        <View className="px-5 mt-8">
          <Text className="text-white text-lg font-bold mb-4">
            Last notifications
          </Text>
          {notifications.map((n, i) => (
            <View
              key={i}
              className="flex-row items-center bg-dark-card2 rounded-2xl p-4 mb-3"
            >
              <View className="w-10 h-10 rounded-full bg-dark-card items-center justify-center mr-3">
                <Ionicons
                  name="alert-circle-outline"
                  size={20}
                  color="rgba(255,255,255,0.6)"
                />
              </View>
              <View className="flex-1">
                <Text className="text-white text-sm font-medium">
                  {n.event}
                </Text>
                <Text className="text-white/40 text-xs mt-0.5">{n.time}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={16}
                color="rgba(255,255,255,0.3)"
              />
            </View>
          ))}
        </View>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
