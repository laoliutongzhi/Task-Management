import type { Category, FilterState, Priority, Status } from "../types";

type Props = {
  categories: Category[];
  filters: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
};

const priorities: Array<{ label: string; value: Priority | "all" }> = [
  { label: "全部优先级", value: "all" },
  { label: "高", value: "high" },
  { label: "中", value: "medium" },
  { label: "低", value: "low" },
];

const statuses: Array<{ label: string; value: Status | "all" }> = [
  { label: "全部状态", value: "all" },
  { label: "待办", value: "todo" },
  { label: "进行中", value: "in_progress" },
  { label: "已完成", value: "done" },
];

export default function FilterBar({ categories, filters, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        className="w-full rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70 sm:w-auto"
        value={filters.categoryId}
        onChange={(event) =>
          onChange({ categoryId: event.target.value as FilterState["categoryId"] })
        }
      >
        <option value="all">全部分类</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      <select
        className="w-full rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70 sm:w-auto"
        value={filters.priority}
        onChange={(event) =>
          onChange({ priority: event.target.value as FilterState["priority"] })
        }
      >
        {priorities.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      <select
        className="w-full rounded-lg border border-borderdark bg-black/30 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-electric-blue/70 sm:w-auto"
        value={filters.status}
        onChange={(event) =>
          onChange({ status: event.target.value as FilterState["status"] })
        }
      >
        {statuses.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
