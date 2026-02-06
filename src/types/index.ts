export type Priority = "high" | "medium" | "low";
export type Status = "todo" | "in_progress" | "done";

export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  categoryId: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  createdAt: string;
}

export interface Settings {
  schemaVersion: number;
}

export interface FilterState {
  categoryId: string | "all";
  priority: Priority | "all";
  status: Status | "all";
  keyword: string;
}

export interface ViewState {
  view: "list" | "edit" | "categories";
  editingTodoId: string | null;
}

export interface Stats {
  total: number;
  todo: number;
  inProgress: number;
  done: number;
  completionRate: number;
}

export const UNCATEGORIZED_ID = "uncategorized";
