import { createElement, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Todo } from "@/types";
const { useTheme } = require("@/context/ThemeContext");

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const { colors } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  };
  return createElement(
    View,
    {
      style: [
        styles.container,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ],
    },
    createElement(
      TouchableOpacity,
      {
        style: [
          styles.checkbox,
          { borderColor: colors.primary },
          todo.completed && {
            backgroundColor: colors.success,
            borderColor: colors.success,
          },
        ],
        onPress: () => onToggle(todo.id),
      },
      todo.completed
        ? createElement(Ionicons, {
            name: "checkmark",
            size: 16,
            color: "#ffffff",
          })
        : null,
    ),
    isEditing
      ? createElement(TextInput, {
          style: [
            styles.input,
            { color: colors.text, borderBottomColor: colors.primary },
          ],
          value: editText,
          onChangeText: setEditText,
          onBlur: handleSave,
          onSubmitEditing: handleSave,
          autoFocus: true,
        })
      : createElement(
          TouchableOpacity,
          { style: styles.textContainer, onPress: () => setIsEditing(true) },
          createElement(
            Text,
            {
              style: [
                styles.text,
                { color: colors.text },
                todo.completed && {
                  textDecorationLine: "line-through",
                  color: colors.textMuted,
                },
              ],
            },
            todo.text,
          ),
        ),
    createElement(
      TouchableOpacity,
      { style: styles.deleteButton, onPress: () => onDelete(todo.id) },
      createElement(Ionicons, {
        name: "trash-outline",
        size: 20,
        color: colors.danger,
      }),
    ),
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxCompleted: {
    backgroundColor: "#6366f1",
  },
  checkmark: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
  },
  textContainer: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: "#1f2937",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#9ca3af",
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#1f2937",
    borderBottomWidth: 1,
    borderBottomColor: "#6366f1",
    paddingVertical: 2,
  },
  deleteButton: {
    padding: 4,
  },
  deleteText: {
    fontSize: 18,
    color: "#ef4444",
  },
});