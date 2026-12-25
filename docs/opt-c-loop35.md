---
name: opt-c-loop35
description: 第 3 路第 17 轮：密码生成器随机索引边界修复
---

# 第 3 路第 17 轮：密码生成器随机索引边界修复

- 回看最近提交 `c972746` 与 `docs/opt-c-loop34.md`：上一轮完善百分比计算器的复制状态反馈；本轮转向检查生成类工具的随机逻辑边界。
- 修复密码生成器 `randomIndex` 在 `max = 2` 时将哨兵值 `255` 误当成有效随机字节的问题。由于拒绝采样的上界为 256，原实现会每次直接返回索引 1，导致两项安全字符组的洗牌顺序固定，失去应有的随机性。现在每次先读取随机字节，再按拒绝采样规则过滤，保证所有有效索引均来自密码学随机源。
- 未修改共享注册/i18n 文件；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`：通过
- `git diff --check`：通过

## 变更文件

- `src/app/password-generator/page.tsx`
- `docs/opt-c-loop35.md`

## 下一轮

- 继续检查尚未处理工具的实际逻辑和边界，优先选择可复现且影响明确的问题，避免重复近期已完成的复制反馈类修补。

Co-Authored-By: Claude Code <noreply@anthropic.com>
