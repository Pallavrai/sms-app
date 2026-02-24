import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export default function SectionHeader({
  title,
  actionLabel,
  onAction,
}: SectionHeaderProps) {
  return (
    <View className="flex-row items-center justify-between mb-4">
      <Text className="text-white text-lg font-bold">{title}</Text>
      {actionLabel && (
        <Pressable onPress={onAction} className="flex-row items-center">
          <Ionicons
            name="add-circle-outline"
            size={18}
            color="rgba(255,255,255,0.5)"
          />
          <Text className="text-white/50 text-xs ml-1">{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}
