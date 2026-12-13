import { useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator
} from "react-native";

interface TodoFormProps {
  onAdd: (text: string) => Promise<void>;
  loading: boolean;
}

export function TodoForm({ onAdd, loading }: TodoFormProps) {
  const [text, setText] = useState("");
  const handleSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    try {
      await onAdd(trimmed);
      setText("");
      Keyboard.dismiss();
    } finally {
    }
  };
  return (
  <View style={styles.container}>
    <TextInput
      style={styles.input}
      placeholder="Нове завдання..."
      placeholderTextColor="#9ca3af"
      value={text}
      onChangeText={setText}
      onSubmitEditing={handleSubmit}
      editable={!loading}
      returnKeyType="done"
    />
    <TouchableOpacity
      style={[
        styles.button,
        (!text.trim() || loading) && styles.buttonDisabled,
      ]}
      onPress={handleSubmit}
      disabled={!text.trim() || loading}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" size="small" />
      ) : (
        <Text style={styles.buttonText}>+</Text>
      )}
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