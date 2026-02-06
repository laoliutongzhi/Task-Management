import type { Category, Todo } from "../types";
import TodoItem from "./TodoItem";

type Props = {
  todos: Todo[];
  categories: Category[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onCycleStatus: (id: string) => void;
};

export default function TodoList({
  todos,
  categories,
  onEdit,
  onDelete,
  onCycleStatus,
}: Props) {
  if (todos.length === 0) {
    return (
      <div className="fade-in rounded-xl border border-dashed border-borderdark bg-card p-8 text-center text-sm text-muted">
        当前没有待办事项
      </div>
    );
  }

  const categoryMap = new Map(categories.map((item) => [item.id, item.name]));

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          categoryName={categoryMap.get(todo.categoryId) ?? "未分类"}
          onEdit={() => onEdit(todo.id)}
          onDelete={() => onDelete(todo.id)}
          onCycleStatus={() => onCycleStatus(todo.id)}
        />
      ))}
    </div>
  );
}
