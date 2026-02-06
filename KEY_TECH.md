# 关键技术文档 — 待办事项应用

版本: v1.0  
日期: 2026-02-05  
适用范围: 前端实现与维护

**状态管理（Zustand）**
- 使用单一全局 store，按领域切片组织：`todosSlice`、`categoriesSlice`、`uiSlice`、`settingsSlice`。
- 关键动作包含：新增/更新/删除待办、状态流转、分类增删改、筛选条件更新。
- 任何数据变更后必须触发持久化写入，保证刷新后数据不丢失。

**LocalStorage 持久化与 schemaVersion**
- 使用固定 keys：`todo_items`、`todo_categories`、`todo_settings`。
- 封装 `safeRead` / `safeWrite`，JSON 解析失败时回退默认值。
- `todo_settings` 存放 `schemaVersion`，版本不匹配时回退默认初始值。

**过滤 / 搜索 / 排序顺序**
- 先筛选（分类/优先级/状态组合）。
- 再搜索（标题 + 描述，大小写不敏感的包含匹配）。
- 最后排序（`status` → `dueDate` 升序 → `priority` 降序）。
- `dueDate` 为空的任务放到排序靠后位置。

**未分类规则与数据一致性**
- 系统内置分类 `uncategorized` / “未分类”，不可删除、不可修改名称。
- 删除任何分类时，归属任务必须迁移到 `uncategorized`。
- 分类列表加载时若缺失 `uncategorized`，需自动补齐。

**时间字段规范**
- `dueDate` 仅日期，格式 `YYYY-MM-DD`。
- `createdAt` / `updatedAt` / `completedAt` 使用 ISO 8601 字符串。
- 状态流转到 `done` 时写入 `completedAt`，离开 `done` 时清空。

**统计与性能**
- 统计基于全部任务数据：`total`、`todo`、`inProgress`、`done`、完成率。
- 通过派生计算与 `useMemo` 避免重复计算，保证 1000 条以内流畅。

**手动验收建议**
- 新增后刷新仍存在。
- 标题为空不可保存。
- 多条件筛选与搜索结果正确。
- 统计随状态变化实时更新。
