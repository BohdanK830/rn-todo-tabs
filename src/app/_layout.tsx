import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { TodoProvider } from "@/context/TodoContext";

function AppStatusBar() {
  const { colors } = useTheme();
  return <StatusBar style={colors.statusBarStyle} />;
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <TodoProvider>
          <AppStatusBar />
          <Stack screenOptions={{ headerShown: false }} />
        </TodoProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}