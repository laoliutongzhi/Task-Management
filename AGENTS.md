# AGENTS — 待办事项应用

版本: v1.0
日期: 2026-02-05
适用对象: AI 助手

**开发规范**
- 技术栈固定: React + TypeScript + Vite + Zustand + Tailwind CSS + date-fns + LocalStorage。
- 状态管理要求: 使用 Zustand 切片 `todosSlice / categoriesSlice / uiSlice / settingsSlice` 并明确职责边界。
- 数据模型与类型: 必须遵循 `Todo / Category / Settings / FilterState / ViewState / Stats` 约定。
- 本地持久化: LocalStorage keys 仅使用 `todo_items / todo_categories / todo_settings`。
- 日期处理: `dueDate` 为 `YYYY-MM-DD`，其余时间为 ISO 字符串。
- 运行/测试命令: `TBD`（待项目初始化后补充）。

**设计要求**
- 单页 SPA，不引入路由；视图由 `ViewState` 驱动。
- 视图范围: 列表页 / 新增编辑页 / 分类管理页。
- 状态流转: `todo → in_progress → done`，进入完成态写入 `completedAt`，离开清空。
- 筛选与搜索: 分类/优先级/状态可组合；搜索命中标题与描述。
- 排序规则: `status` → `dueDate` 升序 → `priority` 降序。
- 统计指标: 完成率、待办、已完成、总数；无数据完成率为 `0%`。
- 内置分类: `uncategorized` / “未分类”，不可删除；删除分类时迁移任务。

**注意事项**
- 禁止引入账号体系、云端同步、团队协作、通知功能（非目标）。
- LocalStorage 读取失败必须回退默认初始值。
- 标题为空禁止保存；删除操作需二次确认。
- 不做与任务无关的改动；文档变更需同步更新日期/版本（如适用）。
