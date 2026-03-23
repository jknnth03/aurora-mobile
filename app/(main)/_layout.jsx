import { Stack } from "expo-router";
import { useState } from "react";

export default function MainLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="cobs" options={{ headerShown: false }} />
      <Stack.Screen name="pest" options={{ headerShown: false }} />
      <Stack.Screen name="birds" options={{ headerShown: false }} />
    </Stack>
  );
}
