---
name: opt-c-loop28
description: 第 3 路第 10 轮：JSON 差异比较输入约束与状态展示
---

# 第 3 路第 10 轮：JSON 差异比较输入约束与状态展示

- 回看最新提交 `7ba95ad` 及 `docs/opt-c-loop27.md`，上一轮已完善随机端口生成器的结果新鲜度与排除列表边界；本轮转向 JSON 差异比较器。
- 两个 JSON 输入原本虽在比较时强制限制为 200,000 字符，但文本框允许继续输入超限内容，用户只能等到提交后才发现无法比较。本轮为两侧文本框增加 `maxLength` 硬约束，并实时展示各自字符数和上限，仍保留比较函数里的校验作为防御性边界。
- 未修改共享注册/i18n 文件；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

## 变更文件

- `src/app/json-diff/page.tsx`
- `docs/opt-c-loop28.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>
