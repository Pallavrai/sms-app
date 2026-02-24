import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DeviceCard from "../../components/DeviceCard";
import RoomTabs from "../../components/RoomTabs";

const rooms = ["All rooms", "Kitchen", "Living room", "Bedroom"];

const devices = [
  {
    id: "speaker",
    icon: "musical-notes" as const,
    name: "Speaker",
    room: "Living room",
    isActive: true,
    color: "orange" as const,
    status: undefined,
    extra: "Top 50 - Global\nPlaylist by Spotify",
  },
  {
    id: "wifi",
    icon: "wifi" as const,
    name: "Wi-Fi router",
    room: "Living room",
    isActive: true,
    color: "blue" as const,
    status: "24.9 MB/s",
  },
  {
    id: "light",
    icon: "bulb-outline" as const,
    name: "Light",
    room: "Living room",
    isActive: false,
    color: "default" as const,
    status: "Off",
  },
  {
    id: "ac",
    icon: "snow-outline" as const,
    name: "Air conditioner",
    room: "Living room",
    isActive: true,
    color: "blue" as const,
    status: undefined,
    extra: "21°C",
  },
  {
    id: "vacuum",
    icon: "disc-outline" as const,
    name: "Vacuum cleaner",
    room: "Living room",
    isActive: false,
    color: "default" as const,
    status: "Off",
  },
  {
    id: "light2",
    icon: "bulb-outline" as const,
    name: "Light",
    room: "Bedroom",
    isActive: false,
    color: "default" as const,
    status: "Off",
  },
];

export default function DevicesScreen() {
  const [activeRoom, setActiveRoom] = useState("All rooms");
  const router = useRouter();

  const filteredDevices =
    activeRoom === "All rooms"
      ? devices
      : devices.filter((d) => d.room === activeRoom);

  const handleDevicePress = (id: string) => {
    if (id === "light" || id === "light2") {
      router.push("/light-control");
    } else if (id === "ac") {
      router.push("/ac-control");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-bg">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <Text className="text-white text-2xl font-bold">Devices</Text>
        </View>

        {/* Room Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-5 mt-2"
        >
          <RoomTabs
            rooms={rooms}
            activeRoom={activeRoom}
            onSelect={setActiveRoom}
          />
        </ScrollView>

        {/* Device Grid */}
        <View className="px-5 mt-2">
          {Array.from(
            { length: Math.ceil(filteredDevices.length / 2) },
            (_, rowIdx) => (
              <View key={rowIdx} className="flex-row gap-3 mb-3">
                {filteredDevices
                  .slice(rowIdx * 2, rowIdx * 2 + 2)
                  .map((device) => (
                    <DeviceCard
                      key={device.id}
                      icon={device.icon}
                      name={device.name}
                      room={device.room}
                      status={device.status}
                      isActive={device.isActive}
                      color={device.color}
                      onPress={() => handleDevicePress(device.id)}
                    >
                      {device.id === "speaker" && (
                        <View className="mt-2">
                          <Text className="text-white/80 text-[11px]">
                            Top 50 - Global
                          </Text>
                          <Text className="text-white/50 text-[10px]">
                            Playlist by Spotify
                          </Text>
                          <View className="flex-row mt-3 gap-3">
                            <Pressable className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
                              <Ionicons
                                name="play-back"
                                size={16}
                                color="white"
                              />
                            </Pressable>
                            <Pressable className="w-10 h-10 rounded-full bg-white items-center justify-center">
                              <Ionicons
                                name="pause"
                                size={16}
                                color="#F97316"
                              />
                            </Pressable>
                            <Pressable className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
                              <Ionicons
                                name="play-forward"
                                size={16}
                                color="white"
                              />
                            </Pressable>
                          </View>
                        </View>
                      )}
                      {device.id === "ac" && (
                        <View className="mt-2 flex-row items-center">
                          <Ionicons
                            name="thermometer-outline"
                            size={14}
                            color="rgba(255,255,255,0.7)"
                          />
                          <Text className="text-white text-xl font-light ml-1">
                            21°C
                          </Text>
                        </View>
                      )}
                      {device.id === "wifi" && (
                        <Text className="text-white text-lg font-light mt-3">
                          24.9 MB/s
                        </Text>
                      )}
                    </DeviceCard>
                  ))}
                {/* Filler for odd rows */}
                {filteredDevices.slice(rowIdx * 2, rowIdx * 2 + 2).length ===
                  1 && <View className="flex-1" />}
              </View>
            ),
          )}
        </View>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
