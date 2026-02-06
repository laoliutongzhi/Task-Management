import type { Category, Settings, Todo } from "../types";
import { UNCATEGORIZED_ID } from "../types";

const TODO_KEY = "todo_items";
const CATEGORY_KEY = "todo_categories";
const SETTINGS_KEY = "todo_settings";
const SCHEMA_VERSION = 1;

const defaultCategory: Category = {
  id: UNCATEGORIZED_ID,
  name: "未分类",
  color: "#94a3b8",
  createdAt: new Date().toISOString(),
};

const defaultSettings: Settings = {
  schemaVersion: SCHEMA_VERSION,
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Swallow storage errors to keep UI responsive.
  }
}

function ensureUncategorized(categories: Category[]): Category[] {
  const exists = categories.some((item) => item.id === UNCATEGORIZED_ID);
  if (exists) {
    return categories;
  }
  return [defaultCategory, ...categories];
}

export function loadTodos(): Todo[] {
  return safeRead<Todo[]>(TODO_KEY, []);
}

export function saveTodos(todos: Todo[]): void {
  safeWrite(TODO_KEY, todos);
}

export function loadCategories(): Category[] {
  const categories = safeRead<Category[]>(CATEGORY_KEY, [defaultCategory]);
  return ensureUncategorized(categories);
}

export function saveCategories(categories: Category[]): void {
  safeWrite(CATEGORY_KEY, ensureUncategorized(categories));
}

export function loadSettings(): Settings {
  const settings = safeRead<Settings>(SETTINGS_KEY, defaultSettings);
  if (settings.schemaVersion !== SCHEMA_VERSION) {
    return defaultSettings;
  }
  return settings;
}

export function saveSettings(settings: Settings): void {
  safeWrite(SETTINGS_KEY, settings);
}

export const storageKeys = {
  TODO_KEY,
  CATEGORY_KEY,
  SETTINGS_KEY,
};
