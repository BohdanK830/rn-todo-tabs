import {
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "@/components/Header";
import { TodoForm } from "@/components/TodoForm";
import { TodoList } from "@/components/TodoList";
import { useTodos } from "@/context/TodoContext";
import { useTheme } from "@/context/ThemeContext";

export default function TasksScreen() {
  const { todos, addTodo, toggleTodo, editTodo, deleteTodo } = useTodos();
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <View style={[styles.card, { backgroundColor: colors.bg }]}>
        <Header
          totalCount={todos.length}
          completedCount={todos.filter((todo) => todo.completed).length}
        />
        <TodoForm onAdd={addTodo} />
        <View style={styles.listWrapper}>
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  card: { flex: 1 },
  listWrapper: { flex: 1 },
});
