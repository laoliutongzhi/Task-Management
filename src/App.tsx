import { useMemo } from "react";
import CategoryManager from "./components/CategoryManager";
import FilterBar from "./components/FilterBar";
import SearchInput from "./components/SearchInput";
import StatsCard from "./components/StatsCard";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useAppStore } from "./store/useAppStore";
import { calcStats, filterTodos, sortTodos } from "./utils/todo";

export default function App() {
  const todos = useAppStore((state) => state.todos);
  const categories = useAppStore((state) => state.categories);
  const filters = useAppStore((state) => state.filters);
  const view = useAppStore((state) => state.view);
  const setFilters = useAppStore((state) => state.setFilters);
  const setView = useAppStore((state) => state.setView);
  const addTodo = useAppStore((state) => state.addTodo);
  const updateTodo = useAppStore((state) => state.updateTodo);
  const deleteTodo = useAppStore((state) => state.deleteTodo);
  const cycleStatus = useAppStore((state) => state.cycleStatus);
  const addCategory = useAppStore((state) => state.addCategory);
  const updateCategory = useAppStore((state) => state.updateCategory);
  const deleteCategory = useAppStore((state) => state.deleteCategory);

  const visibleTodos = useMemo(
    () => sortTodos(filterTodos(todos, filters)),
    [todos, filters]
  );
  const stats = useMemo(() => calcStats(todos), [todos]);

  const editingTodo = view.editingTodoId
    ? todos.find((todo) => todo.id === view.editingTodoId)
    : null;

  const handleDeleteTodo = (id: string) => {
    const ok = window.confirm("确认删除该待办吗？删除后不可恢复。");
    if (ok) {
      deleteTodo(id);
    }
  };

  return (
    <div className="min-h-screen bg-dark text-white">
      <header className="border-b border-borderdark bg-dark">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xl font-semibold">待办事项应用</div>
            <div className="text-sm text-muted">
              本地存储 · Zustand 状态管理
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              className={`rounded-lg px-3 py-2 text-sm transition ${
                view.view === "list"
                  ? "bg-gradient-to-r from-electric-blue to-mint text-white shadow-glow"
                  : "border border-borderdark bg-card text-slate-200 hover:border-slate-400/50"
              }`}
              onClick={() => setView({ view: "list", editingTodoId: null })}
            >
              列表
            </button>
            <button
              className={`rounded-lg px-3 py-2 text-sm transition ${
                view.view === "categories"
                  ? "bg-gradient-to-r from-electric-blue to-mint text-white shadow-glow"
                  : "border border-borderdark bg-card text-slate-200 hover:border-slate-400/50"
              }`}
              onClick={() => setView({ view: "categories", editingTodoId: null })}
            >
              分类管理
            </button>
            <button
              className="rounded-lg bg-gradient-to-r from-electric-blue to-mint px-3 py-2 text-sm text-white shadow-glow transition hover:opacity-90"
              onClick={() => setView({ view: "edit", editingTodoId: null })}
            >
              新增待办
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {view.view === "list" && (
          <div className="space-y-4">
            <StatsCard stats={stats} />
            <div className="fade-in flex flex-col gap-3 rounded-xl border border-borderdark bg-card p-4 shadow-sm md:flex-row md:items-center md:justify-between">
              <FilterBar
                categories={categories}
                filters={filters}
                onChange={setFilters}
              />
              <div className="w-full md:max-w-xs">
                <SearchInput
                  value={filters.keyword}
                  onChange={(value) => setFilters({ keyword: value })}
                />
              </div>
            </div>
            <TodoList
              todos={visibleTodos}
              categories={categories}
              onEdit={(id) => setView({ view: "edit", editingTodoId: id })}
              onDelete={handleDeleteTodo}
              onCycleStatus={cycleStatus}
            />
          </div>
        )}

        {view.view === "edit" && (
          <TodoForm
            categories={categories}
            initialTodo={editingTodo}
            onSubmit={(payload) => {
              if (editingTodo) {
                updateTodo(editingTodo.id, payload);
              } else {
                addTodo(payload);
              }
            }}
            onCancel={() => setView({ view: "list", editingTodoId: null })}
          />
        )}

        {view.view === "categories" && (
          <CategoryManager
            categories={categories}
            onAdd={addCategory}
            onUpdate={updateCategory}
            onDelete={deleteCategory}
          />
        )}
      </main>
    </div>
  );
}
