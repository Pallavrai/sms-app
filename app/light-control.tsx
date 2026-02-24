import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";

const colorPresets = [
  "#FF0000",
  "#FF8800",
  "#FFFF00",
  "#00FF00",
  "#00FFFF",
  "#0088FF",
  "#8800FF",
  "#FF00FF",
];

export default function LightControlScreen() {
  const router = useRouter();
  const [isOn, setIsOn] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#0088FF");
  const [brightness, _setBrightness] = useState(65);

  return (
    <SafeAreaView className="flex-1 bg-dark-bg">
      {/* Header */}
      <View className="px-5 pt-4 pb-2 flex-row items-center justify-between">
        <Pressable
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-dark-card2 items-center justify-center"
        >
          <Ionicons name="arrow-back" size={20} color="white" />
        </Pressable>
        <Text className="text-white text-lg font-semibold">Light</Text>
        <Pressable className="w-10 h-10 rounded-full bg-dark-card2 items-center justify-center">
          <Ionicons
            name="ellipsis-vertical"
            size={18}
            color="rgba(255,255,255,0.5)"
          />
        </Pressable>
      </View>

      <View className="flex-1 items-center px-5">
        {/* Room label */}
        <Text className="text-white/50 text-sm mt-2">Bedroom</Text>

        {/* Color Wheel */}
        <View className="mt-8 items-center justify-center">
          <View className="w-[260px] h-[260px] items-center justify-center">
            <Svg width={260} height={260} viewBox="0 0 260 260">
              <Defs>
                <LinearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <Stop offset="0%" stopColor="#FF0000" />
                  <Stop offset="17%" stopColor="#FF8800" />
                  <Stop offset="33%" stopColor="#FFFF00" />
                  <Stop offset="50%" stopColor="#00FF00" />
                  <Stop offset="67%" stopColor="#00FFFF" />
                  <Stop offset="83%" stopColor="#0088FF" />
                  <Stop offset="100%" stopColor="#8800FF" />
                </LinearGradient>
                <LinearGradient id="grad2" x1="0%" y1="0%" x2="0%" y2="100%">
                  <Stop offset="0%" stopColor="#FF00FF" />
                  <Stop offset="17%" stopColor="#FF0066" />
                  <Stop offset="33%" stopColor="#FF4444" />
                  <Stop offset="50%" stopColor="transparent" stopOpacity={0} />
                  <Stop offset="67%" stopColor="#4444FF" />
                  <Stop offset="83%" stopColor="#8800FF" />
                  <Stop offset="100%" stopColor="#FF00FF" />
                </LinearGradient>
              </Defs>
              <Circle
                cx="130"
                cy="130"
                r="115"
                stroke="url(#grad1)"
                strokeWidth="30"
                fill="none"
                opacity={0.8}
              />
              <Circle
                cx="130"
                cy="130"
                r="115"
                stroke="url(#grad2)"
                strokeWidth="30"
                fill="none"
                opacity={0.5}
              />
            </Svg>

            {/* Power button in center */}
            <Pressable
              onPress={() => setIsOn(!isOn)}
              className={`absolute w-20 h-20 rounded-full items-center justify-center ${
                isOn ? "bg-accent-blue" : "bg-dark-card2"
              }`}
            >
              <Ionicons name="power" size={32} color="white" />
            </Pressable>
          </View>
        </View>

        {/* Color presets */}
        <View className="flex-row mt-8 gap-4">
          {colorPresets.map((color) => (
            <Pressable
              key={color}
              onPress={() => setSelectedColor(color)}
              className={`w-8 h-8 rounded-full ${
                selectedColor === color ? "border-2 border-white" : ""
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </View>

        {/* Brightness slider */}
        <View className="w-full mt-10">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-white/60 text-sm">Brightness</Text>
            <Text className="text-white text-sm font-medium">
              {brightness}%
            </Text>
          </View>
          <View className="h-2 rounded-full bg-dark-card2 overflow-hidden">
            <View
              className="h-full rounded-full bg-accent-blue"
              style={{ width: `${brightness}%` }}
            />
          </View>
        </View>

        {/* Quick actions */}
        <View className="flex-row mt-10 gap-4">
          <Pressable className="flex-1 bg-dark-card2 rounded-2xl p-4 items-center">
            <Ionicons
              name="sunny-outline"
              size={24}
              color="rgba(255,255,255,0.6)"
            />
            <Text className="text-white/60 text-xs mt-2">Warm</Text>
          </Pressable>
          <Pressable className="flex-1 bg-accent-blue rounded-2xl p-4 items-center">
            <Ionicons name="snow-outline" size={24} color="white" />
            <Text className="text-white text-xs mt-2">Cool</Text>
          </Pressable>
          <Pressable className="flex-1 bg-dark-card2 rounded-2xl p-4 items-center">
            <Ionicons
              name="color-palette-outline"
              size={24}
              color="rgba(255,255,255,0.6)"
            />
            <Text className="text-white/60 text-xs mt-2">Custom</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
