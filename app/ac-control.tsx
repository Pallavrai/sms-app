import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

export default function ACControlScreen() {
  const router = useRouter();
  const [temperature, setTemperature] = useState(21);
  const [mode, setMode] = useState<"cool" | "heat" | "auto">("cool");

  const modes = [
    { key: "cool" as const, icon: "snow-outline" as const, label: "Cool" },
    { key: "heat" as const, icon: "flame-outline" as const, label: "Heat" },
    { key: "auto" as const, icon: "sync-outline" as const, label: "Auto" },
  ];

  // Gauge calculation
  const minTemp = 16;
  const maxTemp = 30;
  const progress = (temperature - minTemp) / (maxTemp - minTemp);
  const startAngle = 135;
  const endAngle = 405;
  const sweepAngle = (endAngle - startAngle) * progress;
  const currentAngle = startAngle + sweepAngle;

  const polarToCartesian = (
    cx: number,
    cy: number,
    r: number,
    angleDeg: number,
  ) => {
    const angleRad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(angleRad),
      y: cy + r * Math.sin(angleRad),
    };
  };

  const arcPath = (
    cx: number,
    cy: number,
    r: number,
    sAngle: number,
    eAngle: number,
  ) => {
    const start = polarToCartesian(cx, cy, r, eAngle);
    const end = polarToCartesian(cx, cy, r, sAngle);
    const largeArc = eAngle - sAngle > 180 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
  };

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
        <Text className="text-white text-lg font-semibold">
          Air conditioner
        </Text>
        <Pressable className="w-10 h-10 rounded-full bg-dark-card2 items-center justify-center">
          <Ionicons
            name="ellipsis-vertical"
            size={18}
            color="rgba(255,255,255,0.5)"
          />
        </Pressable>
      </View>

      <View className="flex-1 items-center px-5">
        {/* Mode label */}
        <Text className="text-white/50 text-sm mt-2">Cooling mode</Text>

        {/* Temperature Gauge */}
        <View className="mt-6 items-center justify-center">
          <View className="w-[260px] h-[260px] items-center justify-center">
            <Svg width={260} height={260} viewBox="0 0 260 260">
              <Defs>
                <LinearGradient
                  id="gaugeGrad"
                  x1="0%"
                  y1="100%"
                  x2="100%"
                  y2="0%"
                >
                  <Stop offset="0%" stopColor="#1E40AF" />
                  <Stop offset="100%" stopColor="#3B82F6" />
                </LinearGradient>
              </Defs>
              {/* Background arc */}
              <Path
                d={arcPath(130, 130, 110, startAngle, endAngle)}
                stroke="#242428"
                strokeWidth={12}
                fill="none"
                strokeLinecap="round"
              />
              {/* Progress arc */}
              {progress > 0 && (
                <Path
                  d={arcPath(130, 130, 110, startAngle, currentAngle)}
                  stroke="url(#gaugeGrad)"
                  strokeWidth={12}
                  fill="none"
                  strokeLinecap="round"
                />
              )}
              {/* Tick marks */}
              {Array.from({ length: 15 }, (_, i) => {
                const angle = startAngle + (i * (endAngle - startAngle)) / 14;
                const inner = polarToCartesian(130, 130, 96, angle);
                const outer = polarToCartesian(130, 130, 100, angle);
                return (
                  <Path
                    key={i}
                    d={`M ${inner.x} ${inner.y} L ${outer.x} ${outer.y}`}
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth={1.5}
                  />
                );
              })}
            </Svg>

            {/* Center content */}
            <View className="absolute items-center">
              <Ionicons name="remove" size={20} color="rgba(255,255,255,0.3)" />
              <View className="flex-row items-start mt-1">
                <Text className="text-white text-6xl font-light">
                  {temperature}
                </Text>
                <Text className="text-white/60 text-2xl mt-2">°</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Temperature controls */}
        <View className="flex-row items-center mt-2 gap-8">
          <Pressable
            onPress={() => setTemperature(Math.max(minTemp, temperature - 1))}
            className="w-14 h-14 rounded-full bg-dark-card2 items-center justify-center"
          >
            <Ionicons name="remove" size={24} color="white" />
          </Pressable>
          <View className="items-center">
            <Text className="text-white/40 text-xs">Target</Text>
            <Text className="text-white text-lg font-semibold">
              {temperature}°C
            </Text>
          </View>
          <Pressable
            onPress={() => setTemperature(Math.min(maxTemp, temperature + 1))}
            className="w-14 h-14 rounded-full bg-dark-card2 items-center justify-center"
          >
            <Ionicons name="add" size={24} color="white" />
          </Pressable>
        </View>

        {/* Mode Selector */}
        <View className="flex-row mt-10 gap-4">
          {modes.map((m) => (
            <Pressable
              key={m.key}
              onPress={() => setMode(m.key)}
              className={`flex-1 rounded-2xl p-4 items-center ${
                mode === m.key ? "bg-accent-blue" : "bg-dark-card2"
              }`}
            >
              <Ionicons
                name={m.icon}
                size={24}
                color={mode === m.key ? "white" : "rgba(255,255,255,0.5)"}
              />
              <Text
                className={`text-xs mt-2 ${
                  mode === m.key ? "text-white" : "text-white/50"
                }`}
              >
                {m.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Fan speed and schedule */}
        <View className="flex-row mt-6 gap-3 w-full">
          <Pressable className="flex-1 bg-dark-card2 rounded-2xl p-4 flex-row items-center">
            <View className="w-10 h-10 rounded-full bg-dark-card items-center justify-center mr-3">
              <Ionicons
                name="speedometer-outline"
                size={18}
                color="rgba(255,255,255,0.6)"
              />
            </View>
            <View>
              <Text className="text-white text-sm font-medium">Fan speed</Text>
              <Text className="text-white/40 text-xs">Auto</Text>
            </View>
          </Pressable>
          <Pressable className="flex-1 bg-dark-card2 rounded-2xl p-4 flex-row items-center">
            <View className="w-10 h-10 rounded-full bg-dark-card items-center justify-center mr-3">
              <Ionicons
                name="timer-outline"
                size={18}
                color="rgba(255,255,255,0.6)"
              />
            </View>
            <View>
              <Text className="text-white text-sm font-medium">Schedule</Text>
              <Text className="text-white/40 text-xs">14:00 - 18:00</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
