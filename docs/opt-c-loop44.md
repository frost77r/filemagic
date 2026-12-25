---
name: opt-c-loop44
description: 第 3 路第 26 轮：文本去重器输入规模边界
---

# 第 3 路第 26 轮：文本去重器输入规模边界

- 回看 `docs/opt-c-loop43.md` 和最近提交，避开最近已处理的 Morse、复制状态等工具，转查文本去重器。
- 为逐行去重增加 100,000 UTF-16 单位的输入上限与实时长度提示；超限时不执行分行/去重、不提供复制，并显示可访问错误提示，避免大文本导致页面计算和渲染负担。
- 保留空行及原始大小写的既有行为；忽略大小写的去重键继续用 `toLocaleLowerCase`，排序只作用于唯一行。
- 未修改共享注册/i18n 文件；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`：通过
- `git diff --check`：通过

## 变更文件

- `src/app/text-deduplicator/page.tsx`
- `docs/opt-c-loop44.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>
