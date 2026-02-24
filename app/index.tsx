import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-blue-100">
      <Text className="text-2xl font-bold text-blue-700">
        NativeWind is working!
      </Text>
      <Text className="mt-2 text-sm text-gray-500">
        Tailwind classes are applied via NativeWind
      </Text>
    </View>
  );
}
