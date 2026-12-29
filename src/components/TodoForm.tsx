import { useState } from "react";
import {
  Keyboard,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";

interface TodoFormProps {
  onAdd: (text: string) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const { colors } = useTheme();
  const [text, setText] = useState("");
  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
    Keyboard.dismiss();
  };
  return (
  <View style={[styles.container, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
    <TextInput
      style={[styles.input, { backgroundColor: colors.bg, color: colors.text }]}
      placeholder="Нове завдання..."
      placeholderTextColor={colors.textMuted}
      value={text}
      onChangeText={setText}
      onSubmitEditing={handleSubmit}
      returnKeyType="done"
    />
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: colors.primary },
        !text.trim() && { backgroundColor: colors.textMuted },
      ]}
      onPress={handleSubmit}
      disabled={!text.trim()}
    >
      <Ionicons name="add" size={26} color="#ffffff" />
    </TouchableOpacity>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  input: {
    flex: 1,
    height: 46,
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#1f2937",
  },
  button: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#a5b4fc",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "600",
    lineHeight: 28,
  },
});