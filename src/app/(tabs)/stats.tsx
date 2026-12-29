import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/context/ThemeContext";
import { useTodos } from "@/context/TodoContext";

export default function StatsScreen() {
  const { todos } = useTodos();
  const { colors } = useTheme();
  const completed = todos.filter((todo) => todo.completed).length;
  const active = todos.length - completed;
  const progress = todos.length === 0 ? 0 : Math.round((completed / todos.length) * 100);

  const cards = [
    { label: "Всього завдань", value: todos.length, icon: "list-outline" as const, color: colors.primary },
    { label: "Активні", value: active, icon: "time-outline" as const, color: "#f59e0b" },
    { label: "Виконані", value: completed, icon: "checkmark-circle-outline" as const, color: colors.success },
    { label: "Прогрес", value: `${progress}%`, icon: "trending-up-outline" as const, color: "#8b5cf6" },
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Статистика</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>Продуктивність за весь час</Text>
        <View style={styles.grid}>
          {cards.map((card) => (
            <View
              key={card.label}
              style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={[styles.iconBox, { backgroundColor: card.color + "18" }]}>
                <Ionicons name={card.icon} size={26} color={card.color} />
              </View>
              <Text style={[styles.value, { color: colors.text }]}>{card.value}</Text>
              <Text style={[styles.label, { color: colors.textMuted }]}>{card.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { padding: 16 },
  title: { fontSize: 28, fontWeight: "700" },
  subtitle: { marginTop: 4, marginBottom: 20, fontSize: 14 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: {
    width: "48%",
    minHeight: 150,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  value: { marginTop: 14, fontSize: 28, fontWeight: "800" },
  label: { marginTop: 4, fontSize: 14 },
});
