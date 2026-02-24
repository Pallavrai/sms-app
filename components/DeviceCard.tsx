import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type DeviceCardProps = {
  icon: keyof typeof Ionicons.glyphMap;
  name: string;
  room: string;
  status?: string;
  isActive?: boolean;
  color?: "blue" | "orange" | "default";
  onPress?: () => void;
  children?: React.ReactNode;
};

const bgColors = {
  blue: "bg-accent-blue",
  orange: "bg-accent-orange",
  default: "bg-dark-card2",
};

export default function DeviceCard({
  icon,
  name,
  room,
  status,
  isActive = false,
  color = "default",
  onPress,
  children,
}: DeviceCardProps) {
  const bg = isActive ? bgColors[color] : "bg-dark-card2";

  return (
    <Pressable
      onPress={onPress}
      className={`${bg} rounded-3xl p-4 flex-1 min-h-[140px]`}
    >
      <View className="flex-row items-center justify-between mb-3">
        <View className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
          <Ionicons name={icon} size={20} color="white" />
        </View>
        <Ionicons
          name="ellipsis-vertical"
          size={16}
          color="rgba(255,255,255,0.5)"
        />
      </View>
      <Text className="text-white text-[15px] font-semibold" numberOfLines={1}>
        {name}
      </Text>
      <Text className="text-white/60 text-xs mt-0.5">{room}</Text>
      {children}
      {status !== undefined && (
        <Text className="text-white/50 text-xs mt-2">{status}</Text>
      )}
    </Pressable>
  );
}
