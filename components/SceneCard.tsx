import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type SceneCardProps = {
  icon: keyof typeof Ionicons.glyphMap;
  name: string;
  subtitle?: string;
  isActive?: boolean;
  onPress?: () => void;
};

export default function SceneCard({
  icon,
  name,
  subtitle,
  isActive = false,
  onPress,
}: SceneCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center rounded-2xl px-4 py-3 mr-3 ${
        isActive ? "bg-accent-blue" : "bg-dark-card2"
      }`}
    >
      <View className="w-9 h-9 rounded-full bg-white/20 items-center justify-center mr-3">
        <Ionicons name={icon} size={18} color="white" />
      </View>
      <View>
        <Text className="text-white text-sm font-semibold">{name}</Text>
        {subtitle && (
          <Text className="text-white/60 text-xs mt-0.5">{subtitle}</Text>
        )}
      </View>
    </Pressable>
  );
}
