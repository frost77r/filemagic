---
name: opt-c-loop90
description: 第 3 路本轮：拒绝 TOML 中交叉错配的数组和内联表括号
---

# 第 3 路第 48 轮：校验 TOML 括号类型与嵌套次序

- 查看最近提交及 `docs/opt-c-loop89.md`；上一轮修复低年份闰年日期校验。本轮审查 TOML 多行值和顶层分隔符的括号扫描。
- 旧逻辑只统计括号深度，会把 `[ { ] }` 这类错配嵌套当作括号平衡，允许扫描器继续解析错误 TOML，错误位置/原因不明确。
- `logicalLines` 与 `splitTop` 现在跟踪括号类型栈；遇到交叉错配闭括号立即给出行级错误，同时维持合法数组、内联表与多行值行为。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
