import type { Todo } from "../types";

type Props = {
  todo: Todo;
  categoryName: string;
  onEdit: () => void;
  onDelete: () => void;
  onCycleStatus: () => void;
};

const statusLabel: Record<Todo["status"], string> = {
  todo: "待办",
  in_progress: "进行中",
  done: "已完成",
};

const priorityLabel: Record<Todo["priority"], string> = {
  high: "高",
  medium: "中",
  low: "低",
};

export default function TodoItem({
  todo,
  categoryName,
  onEdit,
  onDelete,
  onCycleStatus,
}: Props) {
  return (
    <div className="fade-in rounded-xl border border-borderdark bg-card p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-lg font-semibold text-white">{todo.title}</div>
          {todo.description && (
            <div className="mt-1 text-sm text-slate-300">{todo.description}</div>
          )}
          <div className="mt-2 text-xs text-muted">
            分类: {categoryName} · 优先级: {priorityLabel[todo.priority]} · 状态:{" "}
            {statusLabel[todo.status]}
          </div>
          {todo.dueDate && (
            <div className="mt-1 text-xs text-muted">截止: {todo.dueDate}</div>
          )}
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            className="rounded-lg border border-borderdark px-3 py-1 text-xs text-slate-200 hover:border-slate-400/60"
            onClick={onCycleStatus}
          >
            切换状态
          </button>
          <button
            className="rounded-lg border border-borderdark px-3 py-1 text-xs text-slate-200 hover:border-slate-400/60"
            onClick={onEdit}
          >
            编辑
          </button>
          <button
            className="rounded-lg border border-red-500/40 px-3 py-1 text-xs text-red-300 hover:border-red-400/60"
            onClick={onDelete}
          >
            删除
          </button>
        </div>
      </div>
    </div>
  );
}
