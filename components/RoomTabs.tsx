import { Pressable, Text, View } from "react-native";

type RoomTabsProps = {
  rooms: string[];
  activeRoom: string;
  onSelect: (room: string) => void;
};

export default function RoomTabs({
  rooms,
  activeRoom,
  onSelect,
}: RoomTabsProps) {
  return (
    <View className="flex-row items-center mb-5">
      {rooms.map((room) => (
        <Pressable
          key={room}
          onPress={() => onSelect(room)}
          className={`px-4 py-2 rounded-full mr-2 ${
            activeRoom === room ? "bg-white" : "bg-transparent"
          }`}
        >
          <Text
            className={`text-sm font-medium ${
              activeRoom === room ? "text-black" : "text-white/50"
            }`}
          >
            {room}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
