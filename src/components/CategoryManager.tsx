import { useEffect, useState } from "react";
import type { Category } from "../types";
import { UNCATEGORIZED_ID } from "../types";

type Props = {
  categories: Category[];
  onAdd: (name: string, color: string) => void;
  onUpdate: (id: string, name: string, color: string) => void;
  onDelete: (id: string) => void;
};

type DraftMap = Record<string, { name: string; color: string }>;

export default function CategoryManager({ categories, onAdd, onUpdate, onDelete }: Props) {
  const [drafts, setDrafts] = useState<DraftMap>({});
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState("#38bdf8");

  useEffect(() => {
    const next: DraftMap = {};
    categories.forEach((category) => {
      next[category.id] = { name: category.name, color: category.color };
    });
    setDrafts(next);
  }, [categories]);

  const handleAdd = () => {
    const trimmed = newName.trim();
    if (!trimmed) {
      return;
    }
    onAdd(trimmed, newColor);
    setNewName("");
  };

  return (
    <div className="fade-in rounded-xl border border-borderdark bg-card p-6 shadow-sm">
      <div className="text-lg font-semibold text-white">分类管理</div>
      <div className="mt-4 grid gap-3">
        <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
          <input
            className="rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
            placeholder="新增分类名称"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
          />
          <input
            type="color"
            className="h-10 w-16 rounded-lg border border-borderdark bg-black/30 px-2"
            value={newColor}
            onChange={(event) => setNewColor(event.target.value)}
          />
          <button
            className="rounded-lg bg-gradient-to-r from-electric-blue to-mint px-4 py-2 text-sm text-white shadow-glow"
            onClick={handleAdd}
          >
            新增分类
          </button>
        </div>
        <div className="space-y-3">
          {categories.map((category) => {
            const draft = drafts[category.id];
            const isDefault = category.id === UNCATEGORIZED_ID;
            return (
              <div
                key={category.id}
                className="grid items-center gap-2 rounded-lg border border-borderdark bg-black/20 p-3 sm:grid-cols-[1fr_auto_auto_auto]"
              >
                <input
                  className="rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
                  value={draft?.name ?? category.name}
                  disabled={isDefault}
                  onChange={(event) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [category.id]: {
                        name: event.target.value,
                        color: draft?.color ?? category.color,
                      },
                    }))
                  }
                />
                <input
                  type="color"
                  className="h-10 w-16 rounded-lg border border-borderdark bg-black/30 px-2"
                  value={draft?.color ?? category.color}
                  disabled={isDefault}
                  onChange={(event) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [category.id]: {
                        name: draft?.name ?? category.name,
                        color: event.target.value,
                      },
                    }))
                  }
                />
                <button
                  className="rounded-lg border border-borderdark px-3 py-2 text-sm text-slate-200"
                  disabled={isDefault}
                  onClick={() => {
                    if (!draft) {
                      return;
                    }
                    onUpdate(category.id, draft.name, draft.color);
                  }}
                >
                  更新
                </button>
                <button
                  className="rounded-lg border border-red-500/40 px-3 py-2 text-sm text-red-300"
                  disabled={isDefault}
                  onClick={() => {
                    const ok = window.confirm("确认删除该分类吗？");
                    if (ok) {
                      onDelete(category.id);
                    }
                  }}
                >
                  删除
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
