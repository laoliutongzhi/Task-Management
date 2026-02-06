import { useState, type FormEvent } from "react";
import type { Category, Todo } from "../types";

type Props = {
  categories: Category[];
  initialTodo?: Todo | null;
  onSubmit: (payload: {
    title: string;
    description: string;
    dueDate: string;
    priority: Todo["priority"];
    categoryId: string;
    status: Todo["status"];
  }) => void;
  onCancel: () => void;
};

export default function TodoForm({ categories, initialTodo, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initialTodo?.title ?? "");
  const [description, setDescription] = useState(initialTodo?.description ?? "");
  const [dueDate, setDueDate] = useState(initialTodo?.dueDate ?? "");
  const [priority, setPriority] = useState<Todo["priority"]>(
    initialTodo?.priority ?? "medium"
  );
  const [categoryId, setCategoryId] = useState<string>(
    initialTodo?.categoryId ?? categories[0]?.id ?? "uncategorized"
  );
  const [status, setStatus] = useState<Todo["status"]>(
    initialTodo?.status ?? "todo"
  );
  const [error, setError] = useState<string>("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setError("标题不能为空");
      return;
    }
    setError("");
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      categoryId,
      status,
    });
  };

  return (
    <form
      className="fade-in rounded-xl border border-borderdark bg-card p-6 shadow-sm"
      onSubmit={handleSubmit}
    >
      <div className="text-lg font-semibold text-white">
        {initialTodo ? "编辑待办" : "新增待办"}
      </div>
      <div className="mt-4 grid gap-4">
        <label className="grid gap-1 text-sm">
          标题
          <input
            className="rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="请输入标题"
          />
        </label>
        <label className="grid gap-1 text-sm">
          描述
          <textarea
            className="min-h-[80px] rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="可选"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            截止日期
            <input
              type="date"
              className="rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />
          </label>
          <label className="grid gap-1 text-sm">
            优先级
            <select
              className="rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as Todo["priority"])
              }
            >
              <option value="high">高</option>
              <option value="medium">中</option>
              <option value="low">低</option>
            </select>
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            分类
            <select
              className="rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            状态
            <select
              className="rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
              value={status}
              onChange={(event) => setStatus(event.target.value as Todo["status"])}
            >
              <option value="todo">待办</option>
              <option value="in_progress">进行中</option>
              <option value="done">已完成</option>
            </select>
          </label>
        </div>
        {error && <div className="text-sm text-red-300">{error}</div>}
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-lg bg-gradient-to-r from-electric-blue to-mint px-4 py-2 text-sm text-white shadow-glow"
          >
            保存
          </button>
          <button
            type="button"
            className="rounded-lg border border-borderdark px-4 py-2 text-sm text-slate-200"
            onClick={onCancel}
          >
            取消
          </button>
        </div>
      </div>
    </form>
  );
}
