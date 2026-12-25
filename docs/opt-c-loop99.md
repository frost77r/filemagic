---
name: opt-c-loop99
description: 第 3 路本轮：ULID 生成器展示可读时间戳
---

# 第 3 路第 57 轮：ULID 生成器展示可读时间戳

- 检查近期提交和 `docs/opt-c-loop98.md`；上一轮完善了 UUID 复制计时器。本轮继续审查 ULID 工具的输出解释。
- ULID 页面此前只说明前 10 个字符是毫秒时间戳，没有把时间戳转换成用户可读的日期时间，难以快速核对生成结果。
- 新增基于 Crockford Base32 前缀解码的时间戳读取，并逐条展示 ISO 8601 时间。编码仍以 48 位毫秒时间戳为约束，解码按 ULID 的 130 位表示中两位前导零规则还原。

## 验证

- `npx tsc --noEmit`
- `git diff --check`
- 未修改共享注册/i18n，未启动常驻服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>
