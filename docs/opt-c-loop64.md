---
name: opt-c-loop64
description: 第 3 路本轮：修正字数统计器纯空白文本计数
---

# 第 3 路第 22 轮：保留纯空白文本字符计数

- 回看最近提交与 `docs/opt-c-loop63.md`：上一轮处理 Cron 表达式输入复杂度；本轮检查字数统计器的空白边界，未重复前几轮复制反馈或子网输入修复。
- 发现统计逻辑在 `trim()` 结果为空时提前返回全零，导致用户输入空格、制表符或换行时字符数被错误清零。移除提前返回，让现有 Unicode grapheme 计数继续统计原始输入；单词、句子、段落仍按去空白后的内容统计为零，阅读时长也保持零。
- 仅修改 `src/app/word-counter/page.tsx` 及本记录；未改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
