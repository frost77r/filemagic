---
name: opt-c-loop107
description: 第 3 路本轮：TOML 转 JSON 输入与嵌套深度保护
---

# 第 3 路第 65 轮：TOML 转 JSON 输入与嵌套深度保护

- 查看最近提交与 `docs/opt-c-loop106.md`；上一轮处理 JSON 转 XML 的输入规模和深度边界，本轮审查 TOML 转 JSON 解析器。
- 输入长度限制为 500,000 字符；超过限制时在解析前以明确错误退出。
- TOML 数组/内联表嵌套以及点分键路径限制为 100 层，避免递归解析和路径处理遭遇极端深度时耗尽调用栈。
- 原有 TOML 支持语法、解析结果及错误行号逻辑保持不变。

## 验证

- `npx tsc --noEmit` 通过。
- `git diff --check` 通过。
- 未修改共享注册/i18n，未启动常驻服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>
