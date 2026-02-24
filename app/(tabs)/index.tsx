import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SceneCard from "../../components/SceneCard";
import SectionHeader from "../../components/SectionHeader";
import WidgetCard from "../../components/WidgetCard";

const quickAccessItems = [
  { icon: "bed-outline" as const, label: "Bedroom" },
  { icon: "tv-outline" as const, label: "Living" },
  { icon: "restaurant-outline" as const, label: "Kitchen" },
  { icon: "car-outline" as const, label: "Garage" },
  { icon: "leaf-outline" as const, label: "Garden" },
  { icon: "add" as const, label: "Add" },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-dark-bg">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-white text-3xl font-bold">Hi, Pallav</Text>
              <Text className="text-white/50 text-sm mt-1">
                4 family members at home
              </Text>
            </View>
            <View className="w-12 h-12 rounded-full bg-dark-card2 items-center justify-center overflow-hidden">
              <Ionicons name="person" size={24} color="rgba(255,255,255,0.6)" />
            </View>
          </View>
        </View>

        {/* Quick Access Icons */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-5 mt-4"
          contentContainerStyle={{ gap: 16 }}
        >
          {quickAccessItems.map((item, i) => (
            <Pressable key={i} className="items-center">
              <View
                className={`w-14 h-14 rounded-full items-center justify-center ${
                  i === 0 ? "bg-accent-blue" : "bg-dark-card2"
                }`}
              >
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={i === 0 ? "white" : "rgba(255,255,255,0.6)"}
                />
              </View>
              <Text className="text-white/60 text-[11px] mt-2">
                {item.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Scenes Section */}
        <View className="px-5 mt-8">
          <SectionHeader title="Scenes" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <SceneCard
              icon="flame-outline"
              name="Cooking"
              subtitle="1h 20m left"
              isActive
            />
            <SceneCard icon="log-out-outline" name="Exit home" />
            <SceneCard icon="moon-outline" name="Night mode" />
          </ScrollView>
        </View>

        {/* Widgets Section */}
        <View className="px-5 mt-8">
          <SectionHeader title="Widgets" actionLabel="Add widget" />

          {/* Camera + AC Row */}
          <View className="flex-row">
            <WidgetCard
              type="camera"
              title="Camera"
              room="Living room"
              onPress={() => router.push("/camera")}
            />
            <WidgetCard
              type="ac"
              title="Air conditioner"
              room="Living room"
              onPress={() => router.push("/ac-control")}
            />
          </View>

          {/* Light Brightness */}
          <WidgetCard
            type="brightness"
            title="Light brightness"
            room="Kitchen"
            value="48%"
            onPress={() => router.push("/light-control")}
          />
        </View>

        {/* Bottom Spacer */}
        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
