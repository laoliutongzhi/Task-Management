import { compareAsc, parseISO } from "date-fns";
import type { FilterState, Stats, Todo } from "../types";

const statusOrder: Record<Todo["status"], number> = {
  todo: 0,
  in_progress: 1,
  done: 2,
};

const priorityOrder: Record<Todo["priority"], number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function normalizeKeyword(keyword: string): string {
  return keyword.trim().toLowerCase();
}

export function matchesKeyword(todo: Todo, keyword: string): boolean {
  const normalized = normalizeKeyword(keyword);
  if (!normalized) {
    return true;
  }
  const target = `${todo.title} ${todo.description}`.toLowerCase();
  return target.includes(normalized);
}

export function filterTodos(todos: Todo[], filters: FilterState): Todo[] {
  return todos.filter((todo) => {
    if (filters.categoryId !== "all" && todo.categoryId !== filters.categoryId) {
      return false;
    }
    if (filters.priority !== "all" && todo.priority !== filters.priority) {
      return false;
    }
    if (filters.status !== "all" && todo.status !== filters.status) {
      return false;
    }
    if (!matchesKeyword(todo, filters.keyword)) {
      return false;
    }
    return true;
  });
}

function compareDueDate(a: Todo, b: Todo): number {
  if (!a.dueDate && !b.dueDate) {
    return 0;
  }
  if (!a.dueDate) {
    return 1;
  }
  if (!b.dueDate) {
    return -1;
  }
  try {
    return compareAsc(parseISO(a.dueDate), parseISO(b.dueDate));
  } catch {
    return a.dueDate.localeCompare(b.dueDate);
  }
}

export function sortTodos(todos: Todo[]): Todo[] {
  return [...todos].sort((a, b) => {
    const statusDiff = statusOrder[a.status] - statusOrder[b.status];
    if (statusDiff !== 0) {
      return statusDiff;
    }
    const dueDiff = compareDueDate(a, b);
    if (dueDiff !== 0) {
      return dueDiff;
    }
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}

export function calcStats(todos: Todo[]): Stats {
  const total = todos.length;
  const todo = todos.filter((item) => item.status === "todo").length;
  const inProgress = todos.filter((item) => item.status === "in_progress").length;
  const done = todos.filter((item) => item.status === "done").length;
  const completionRate = total === 0 ? 0 : done / total;

  return {
    total,
    todo,
    inProgress,
    done,
    completionRate,
  };
}
