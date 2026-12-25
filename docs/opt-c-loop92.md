---
name: opt-c-loop92
description: 第 3 路本轮：严格校验罗马数字转换器的阿拉伯数字输入
---

# 第 3 路第 50 轮：拒绝罗马数字转换器中的非十进制整数字符串

- 查看最近提交与 `docs/opt-c-loop91.md`；上一轮修复 IPv6 ULA 生成器复制反馈竞态。本轮审查罗马数字转换器输入边界。
- 原转换器用 `Number()` 与整数范围判断输入，导致 `1e3` 等指数记法被接受并转换为罗马数字，尽管输入框要求的是 1–3999 的整数。
- 阿拉伯数字输入现在先要求仅包含 ASCII 数字，再执行原有范围和整数检查；拒绝指数、小数、符号和空白格式。
- 保留并提交工作区中上一轮的 IPv6 ULA 复制请求失效修复。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
