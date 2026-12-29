import { Ionicons } from "@expo/vector-icons";
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import { useTodos } from "@/context/TodoContext";

export default function SettingsScreen() {
  const { isDarkMode, toggleTheme, colors } = useTheme();
  const { todos, clearCompleted, clearAll } = useTodos();
  const completedCount = todos.filter((todo) => todo.completed).length;

  const confirmClearCompleted = () => {
    if (completedCount === 0) {
      Alert.alert("Немає завершених завдань", "Завершених завдань для видалення немає.");
      return;
    }
    Alert.alert(
      "Очистити виконані?",
      `Буде видалено ${completedCount} завдання(ів).`,
      [
        { text: "Скасувати", style: "cancel" },
        { text: "Очистити", style: "destructive", onPress: () => void clearCompleted() },
      ],
    );
  };

  const confirmClearAll = () => {
    if (todos.length === 0) {
      Alert.alert("Список порожній", "Немає завдань для видалення.");
      return;
    }
    Alert.alert(
      "Видалити всі завдання?",
      "Цю дію неможливо скасувати.",
      [
        { text: "Скасувати", style: "cancel" },
        { text: "Видалити", style: "destructive", onPress: () => void clearAll() },
      ],
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Налаштування</Text>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.themeRow}>
            <View style={[styles.iconBox, { backgroundColor: colors.primary + "18" }]}>
              <Ionicons name={isDarkMode ? "moon" : "sunny"} size={24} color={colors.primary} />
            </View>
            <View style={styles.themeText}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {isDarkMode ? "Темна тема" : "Світла тема"}
              </Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textMuted }]}>Зовнішній вигляд додатку</Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={() => void toggleTheme()}
              trackColor={{ false: "#d1d5db", true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionHeader, { color: colors.textMuted }]}>Керування завданнями</Text>
          <TouchableOpacity
            style={[styles.actionButton, { borderTopColor: colors.border }]}
            onPress={confirmClearCompleted}
          >
            <Ionicons name="checkmark-done-outline" size={22} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.text }]}>Очистити виконані завдання</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, { borderTopColor: colors.border }]}
            onPress={confirmClearAll}
          >
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
            <Text style={[styles.actionText, { color: colors.danger }]}>Видалити всі завдання</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        <View style={[styles.section, styles.about, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
          <View style={styles.aboutText}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Todo App</Text>
            <Text style={[styles.sectionSubtitle, { color: colors.textMuted }]}>v2.0.0</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { padding: 16, gap: 16 },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 4 },
  section: { borderWidth: 1, borderRadius: 16, overflow: "hidden" },
  themeRow: { flexDirection: "row", alignItems: "center", padding: 16 },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  themeText: { flex: 1, marginHorizontal: 12 },
  sectionTitle: { fontSize: 16, fontWeight: "700" },
  sectionSubtitle: { fontSize: 13, marginTop: 2 },
  sectionHeader: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8, fontSize: 13, fontWeight: "700" },
  actionButton: {
    height: 58,
    borderTopWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 12,
  },
  actionText: { flex: 1, fontSize: 15, fontWeight: "600" },
  about: { flexDirection: "row", alignItems: "center", padding: 16 },
  aboutText: { marginLeft: 12 },
});
