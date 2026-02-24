import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type WidgetCardProps = {
  type: "camera" | "ac" | "brightness";
  title: string;
  room: string;
  value?: string;
  onPress?: () => void;
};

export default function WidgetCard({
  type,
  title,
  room,
  value,
  onPress,
}: WidgetCardProps) {
  if (type === "camera") {
    return (
      <Pressable
        onPress={onPress}
        className="bg-dark-card2 rounded-3xl overflow-hidden flex-1 mr-3"
      >
        <View className="h-[100px] bg-dark-card justify-center items-center">
          <View className="absolute inset-0 bg-gray-800 items-center justify-center">
            <Ionicons name="videocam" size={32} color="rgba(255,255,255,0.3)" />
          </View>
          <View className="absolute top-2 right-2 flex-row items-center bg-red-500 rounded-full px-2 py-0.5">
            <View className="w-1.5 h-1.5 rounded-full bg-white mr-1" />
            <Text className="text-white text-[10px] font-semibold">Live</Text>
          </View>
        </View>
        <View className="p-3">
          <Text className="text-white text-sm font-semibold">{title}</Text>
          <Text className="text-white/50 text-xs mt-0.5">{room}</Text>
        </View>
      </Pressable>
    );
  }

  if (type === "ac") {
    return (
      <Pressable
        onPress={onPress}
        className="bg-dark-card2 rounded-3xl p-4 flex-1"
      >
        <Text className="text-white text-sm font-semibold">{title}</Text>
        <Text className="text-white/50 text-xs mt-0.5">{room}</Text>
        <View className="flex-row items-end justify-between mt-4">
          <View className="flex-row items-start">
            <Text className="text-white text-4xl font-light">21</Text>
            <Text className="text-white/60 text-lg mt-1">°</Text>
          </View>
          <View className="flex-row">
            <Pressable className="w-8 h-8 rounded-full bg-dark-card items-center justify-center mr-2">
              <Ionicons name="remove" size={16} color="white" />
            </Pressable>
            <Pressable className="w-8 h-8 rounded-full bg-dark-card items-center justify-center">
              <Ionicons name="add" size={16} color="white" />
            </Pressable>
          </View>
        </View>
      </Pressable>
    );
  }

  // brightness
  return (
    <Pressable onPress={onPress} className="bg-dark-card2 rounded-3xl p-4 mt-3">
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-white text-sm font-semibold">{title}</Text>
          <Text className="text-white/50 text-xs mt-0.5">{room}</Text>
        </View>
        <Text className="text-white/50 text-sm">{value}</Text>
      </View>
      <View className="mt-3 h-2 rounded-full bg-dark-card overflow-hidden">
        <View className="h-full w-[48%] rounded-full bg-accent-blue" />
      </View>
    </Pressable>
  );
}
