import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppProvider } from "../context/AppContext";
import { Colors } from "../constants/Colors";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: Colors.primary },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: { fontWeight: "700" },
            contentStyle: { backgroundColor: Colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="interrupt"
            options={{ title: "中断メモを残す", presentation: "modal" }}
          />
          <Stack.Screen name="resume/[id]" options={{ title: "再開する" }} />
          <Stack.Screen name="task/[id]" options={{ title: "中断ログ" }} />
        </Stack>
      </AppProvider>
    </SafeAreaProvider>
  );
}
