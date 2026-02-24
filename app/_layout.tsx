import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "./global.css";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#0D0D0F" },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="otp" />
        <Stack.Screen name="zones" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="ac-control" />
        <Stack.Screen name="light-control" />
      </Stack>
    </>
  );
}
