import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import type { ThemeColors } from "@/types";

type ThemeMode = "light" | "dark";

interface ThemeContextType {
  isDarkMode: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
}

export const lightColors: ThemeColors = {
  bg: "#f3f4f6",
  surface: "#ffffff",
  text: "#111827",
  textMuted: "#6b7280",
  border: "#e5e7eb",
  primary: "#6366f1",
  success: "#22c55e",
  danger: "#ef4444",
  statusBarStyle: "dark",
};

export const darkColors: ThemeColors = {
  bg: "#111827",
  surface: "#1f2937",
  text: "#f9fafb",
  textMuted: "#9ca3af",
  border: "#374151",
  primary: "#818cf8",
  success: "#4ade80",
  danger: "#f87171",
  statusBarStyle: "light",
};

const ThemeContext = createContext<ThemeContextType | null>(null);
const THEME_KEY = "@todo_theme_mode";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("light");

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((savedMode) => {
      if (savedMode === "dark") {
        setMode("dark");
      }
    });
  }, []);

  const toggleTheme = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    AsyncStorage.setItem(THEME_KEY, newMode);
  };

  const value = {
    isDarkMode: mode === "dark",
    colors: mode === "dark" ? darkColors : lightColors,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
