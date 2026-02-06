import { create } from "zustand";
import type { Category, FilterState, Settings, Todo, ViewState } from "../types";
import { UNCATEGORIZED_ID } from "../types";
import {
  loadCategories,
  loadSettings,
  loadTodos,
  saveCategories,
  saveSettings,
  saveTodos,
} from "../storage/localStorage";

type TodoInput = {
  title: string;
  description?: string;
  dueDate?: string;
  priority: Todo["priority"];
  categoryId: string;
  status?: Todo["status"];
};

type AppState = {
  todos: Todo[];
  categories: Category[];
  settings: Settings;
  view: ViewState;
  filters: FilterState;
  addTodo: (input: TodoInput) => void;
  updateTodo: (id: string, patch: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  cycleStatus: (id: string) => void;
  addCategory: (name: string, color: string) => void;
  updateCategory: (id: string, name: string, color: string) => void;
  deleteCategory: (id: string) => void;
  moveCategory: (fromId: string, toId: string) => void;
  setFilters: (patch: Partial<FilterState>) => void;
  setView: (patch: Partial<ViewState>) => void;
};

const initialTodos = loadTodos();
const initialCategories = loadCategories();
const initialSettings = loadSettings();

const initialView: ViewState = {
  view: "list",
  editingTodoId: null,
};

const initialFilters: FilterState = {
  categoryId: "all",
  priority: "all",
  status: "all",
  keyword: "",
};

function generateId(): string {
  if (crypto && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useAppStore = create<AppState>((set, get) => ({
  todos: initialTodos,
  categories: initialCategories,
  settings: initialSettings,
  view: initialView,
  filters: initialFilters,
  addTodo: (input) => {
    const now = new Date().toISOString();
    const todo: Todo = {
      id: generateId(),
      title: input.title.trim(),
      description: input.description?.trim() ?? "",
      dueDate: input.dueDate ?? "",
      priority: input.priority,
      categoryId: input.categoryId,
      status: input.status ?? "todo",
      createdAt: now,
      updatedAt: now,
      completedAt: input.status === "done" ? now : null,
    };
    set((state) => {
      const next = [...state.todos, todo];
      saveTodos(next);
      return { todos: next, view: { view: "list", editingTodoId: null } };
    });
  },
  updateTodo: (id, patch) => {
    set((state) => {
      const now = new Date().toISOString();
      const next = state.todos.map((todo) => {
        if (todo.id !== id) {
          return todo;
        }
        const nextStatus = patch.status ?? todo.status;
        let completedAt = todo.completedAt;
        if (nextStatus === "done" && todo.status !== "done") {
          completedAt = now;
        }
        if (nextStatus !== "done" && todo.status === "done") {
          completedAt = null;
        }
        return {
          ...todo,
          ...patch,
          title: patch.title ? patch.title.trim() : todo.title,
          description:
            patch.description !== undefined
              ? patch.description.trim()
              : todo.description,
          status: nextStatus,
          completedAt,
          updatedAt: now,
        };
      });
      saveTodos(next);
      return { todos: next, view: { view: "list", editingTodoId: null } };
    });
  },
  deleteTodo: (id) => {
    set((state) => {
      const next = state.todos.filter((todo) => todo.id !== id);
      saveTodos(next);
      return { todos: next };
    });
  },
  cycleStatus: (id) => {
    const order: Todo["status"][] = ["todo", "in_progress", "done"];
    const todo = get().todos.find((item) => item.id === id);
    if (!todo) {
      return;
    }
    const currentIndex = order.indexOf(todo.status);
    const nextStatus = order[(currentIndex + 1) % order.length];
    get().updateTodo(id, { status: nextStatus });
  },
  addCategory: (name, color) => {
    const now = new Date().toISOString();
    const category: Category = {
      id: generateId(),
      name: name.trim(),
      color,
      createdAt: now,
    };
    set((state) => {
      const next = [...state.categories, category];
      saveCategories(next);
      return { categories: next };
    });
  },
  updateCategory: (id, name, color) => {
    if (id === UNCATEGORIZED_ID) {
      return;
    }
    set((state) => {
      const next = state.categories.map((category) =>
        category.id === id
          ? { ...category, name: name.trim(), color }
          : category
      );
      saveCategories(next);
      return { categories: next };
    });
  },
  deleteCategory: (id) => {
    if (id === UNCATEGORIZED_ID) {
      return;
    }
    set((state) => {
      const todos = state.todos.map((todo) =>
        todo.categoryId === id ? { ...todo, categoryId: UNCATEGORIZED_ID } : todo
      );
      const categories = state.categories.filter((item) => item.id !== id);
      saveTodos(todos);
      saveCategories(categories);
      return { todos, categories };
    });
  },
  moveCategory: (fromId, toId) => {
    set((state) => {
      const next = state.todos.map((todo) =>
        todo.categoryId === fromId ? { ...todo, categoryId: toId } : todo
      );
      saveTodos(next);
      return { todos: next };
    });
  },
  setFilters: (patch) => {
    set((state) => ({ filters: { ...state.filters, ...patch } }));
  },
  setView: (patch) => {
    set((state) => ({ view: { ...state.view, ...patch } }));
  },
}));
