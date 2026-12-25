---
name: opt-c-loop108
description: 第 3 路本轮：JSON 转 TOML 输入规模与递归边界
---

# 第 3 路第 66 轮：JSON 转 TOML 输入规模与递归边界

- 查看最近提交与 `docs/opt-c-loop107.md`；上一轮处理 TOML 转 JSON 的输入规模和嵌套深度，本轮审查相邻的 JSON 转 TOML 编码器。
- 在 JSON 解析前限制输入为 500,000 字符，并在转换前遍历值树，限制嵌套深度为 100 层、值节点数为 100,000 个，避免极端结构导致递归渲染耗尽调用栈或长时间占用页面。
- 对非有限数字继续明确拒绝，并限制生成的 TOML 输出为 1,000,000 字符；原有根对象校验、键名转义、null 拒绝和表格输出格式保持不变。

## 验证

- `npx tsc --noEmit` 通过。
- `git diff --check` 通过。
- 未修改共享注册/i18n，未启动常驻服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>
