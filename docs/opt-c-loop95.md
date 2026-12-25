---
name: opt-c-loop95
description: 第 3 路本轮：修正 ETA 进度接近完成时的精度问题
---

# 第 3 路第 53 轮：修正 ETA 进度接近完成时的精度问题

- 查看最近提交及 `docs/opt-c-loop94.md`；上一轮已为 ETA 结果加入复制交互，本轮继续检查同一工具的边界计算。
- 原计算先把完成量除以总量得到比例，再用 `1 - progress` 计算剩余量；当完成量与总量非常接近时，浮点舍入可能让比例提前变成 1，错误显示“已完成”。
- 改为仅在完成量与总量完全相等（或百分比为 100）时判断完成，剩余时间使用 `(总量 - 已完成量) / 已完成量` 计算，避免比例舍入丢失剩余进度。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
