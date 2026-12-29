import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, createElement, useContext, useEffect, useState } from "react";
import type { Todo } from "@/types";

interface TodoContextType {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
  deleteTodo: (id: string) => void;
  clearCompleted: () => void;
  clearAll: () => void;
}

const TodoContext = createContext<TodoContextType | null>(null);
const TODOS_KEY = "@todo_list";

function createTodo(text: string): Todo {
  const createdAt = Date.now();
  return {
    id: createdAt.toString(),
    text,
    completed: false,
    createdAt,
  };
}

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(TODOS_KEY).then((savedTodos) => {
      if (savedTodos) {
        setTodos(JSON.parse(savedTodos));
      }
    });
  }, []);

  const saveTodos = (newTodos: Todo[]) => {
    setTodos(newTodos);
    AsyncStorage.setItem(TODOS_KEY, JSON.stringify(newTodos));
  };

  const addTodo = (text: string) => {
    saveTodos([...todos, createTodo(text)]);
  };

  const toggleTodo = (id: string) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );
    saveTodos(newTodos);
  };

  const editTodo = (id: string, text: string) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, text } : todo,
    );
    saveTodos(newTodos);
  };

  const deleteTodo = (id: string) => {
    saveTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    saveTodos(todos.filter((todo) => !todo.completed));
  };

  const clearAll = () => {
    saveTodos([]);
  };

  return createElement(
    TodoContext.Provider,
    {
      value: {
        todos,
        addTodo,
        toggleTodo,
        editTodo,
        deleteTodo,
        clearCompleted,
        clearAll,
      },
    },
    children,
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used inside TodoProvider");
  }
  return context;
}
