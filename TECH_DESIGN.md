TECH_DESIGN — 待办事项应用

版本: v1.0
日期: 2026-02-05
技术栈: React + TypeScript + Vite + Zustand + Tailwind CSS + date-fns + LocalStorage

**目标与范围**
本技术设计用于落地 PRD 中的核心功能与非目标边界，聚焦单页 SPA 的本地待办管理体验，不包含账号体系、云端同步、团队协作或通知能力。

**技术栈与原因**
- React + TypeScript + Vite: 组件化与类型安全，开发与构建效率高。
- Zustand: 轻量状态管理，代码量小，适合中小规模应用。
- Tailwind CSS: 原子化样式，便于快速构建与统一视觉规范。
- date-fns: 轻量日期处理，覆盖格式化与比较等常见需求。
- LocalStorage: 满足本地持久化与离线可用。

**应用架构概览**
应用为单页 SPA，不引入路由库，通过 `ViewState` 控制视图切换。
主要模块划分:
- 状态层: Zustand store，负责领域数据与 UI 状态。
- 视图层: 列表、编辑、分类管理三类视图。
- 持久化层: LocalStorage 读写与异常兜底。
- 工具层: 日期处理、排序与过滤等纯函数工具。

**数据模型与字段约束**
日期格式约束:
- `dueDate` 仅包含日期，格式 `YYYY-MM-DD`。
- `createdAt`、`updatedAt`、`completedAt` 使用 ISO 8601 字符串。
- 进入完成态时写入 `completedAt`，离开完成态时清空为 `null`。

TypeScript 接口定义:
```ts
export type Priority = "high" | "medium" | "low";
export type Status = "todo" | "in_progress" | "done";

export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  priority: Priority;
  categoryId: string;
  status: Status;
  createdAt: string; // ISO
  updatedAt: string; // ISO
  completedAt: string | null; // ISO
}

export interface Category {
  id: string;
  name: string;
  color: string;
  createdAt: string; // ISO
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
  completionRate: number; // 0-1
}
```

内置分类:
- ID 固定为 `uncategorized`，名称为 `未分类`，不可删除。
- 删除分类时，原分类下待办自动迁移到 `uncategorized`。

**状态管理设计（Zustand）**
Store 切片划分与职责:
- `todosSlice`: 增删改、状态流转、批量迁移分类。
- `categoriesSlice`: 分类增删改与内置分类保护。
- `uiSlice`: 视图切换、筛选条件与搜索关键字。
- `settingsSlice`: `schemaVersion` 管理与默认值。

派生选择器与数据:
- `selectVisibleTodos`: 依据筛选与搜索返回结果列表。
- `selectSortedTodos`: 对可见列表按规则排序。
- `selectStats`: 统计完成率与数量。

**本地持久化策略**
LocalStorage keys:
- `todo_items`
- `todo_categories`
- `todo_settings`

持久化流程:
- 启动时 hydrate，读取失败则回退到默认初始值。
- 任何变更后同步写入 LocalStorage。
- `schemaVersion` 存于 `todo_settings` 以支持未来迁移。

**视图与组件划分**
视图:
- 列表页（统计、筛选、搜索、列表、快捷状态切换）
- 新增/编辑页（表单、保存/取消）
- 分类管理页（新增、编辑、删除）

组件清单:
- StatsCard
- FilterBar
- SearchInput
- TodoList
- TodoItem
- TodoForm
- CategoryManager
- CategoryList
- CategoryItem
- ConfirmDialog

**关键流程与数据流**
新增流程:
1. 列表页点击“新增”进入编辑视图，`editingTodoId = null`。
2. 表单输入本地状态，点击保存触发校验。
3. 生成 `id` 与 `createdAt`，写入 store 并持久化。
4. 返回列表视图并刷新列表。

编辑流程:
1. 列表项点击“编辑”进入编辑视图并加载数据。
2. 保存时更新字段与 `updatedAt`。
3. 返回列表视图并刷新。

状态流转:
1. 列表项点击状态按钮，按顺序切换 `todo → in_progress → done`。
2. 切换到 `done` 写入 `completedAt`，离开 `done` 清空。

筛选与搜索:
1. 基于筛选条件过滤。
2. 关键字对 `title` 与 `description` 做包含匹配。
3. 对结果执行排序。

删除分类:
1. 分类删除前二次确认。
2. 迁移该分类下待办到 `uncategorized`。
3. 删除分类并持久化。

**排序与筛选规则**
排序规则:
- 按 `status` → `dueDate` 升序 → `priority` 降序。

筛选规则:
- 分类、优先级、状态可组合生效。
- 搜索在筛选后执行，结果列表再排序。

**边界条件与异常处理**
- 空列表显示空状态提示。
- 搜索无结果显示“无匹配结果”。
- 标题为空禁止保存并提示。
- 删除需二次确认，删除后不可恢复。
- LocalStorage 读取异常时回退到默认初始值。

**性能与可维护性**
- 1000 条以内操作流畅。
- 通过选择器与 `useMemo` 缓存派生数据。
- 纯函数实现过滤与排序，便于测试与复用。

**测试与验收场景**
1. 新增待办后刷新页面数据仍存在。
2. 标题为空无法保存并提示。
3. 分类/优先级/状态组合筛选正确。
4. 搜索可命中标题与描述内容。
5. 编辑后字段更新并列表同步刷新。
6. 删除需二次确认，删除后不可恢复。
7. 完成率与统计数字随状态变化实时更新。
8. 删除分类后，原分类待办归入“未分类”。
9. LocalStorage 异常时回退到初始默认值仍可操作。

**假设与默认值**
- 仅前端 SPA，无后端与账号系统。
- 仅支持现代浏览器，不考虑兼容性降级。
- “未分类”为内置分类，不可删除。
- UI 不涉及路由，URL 不包含视图状态。
