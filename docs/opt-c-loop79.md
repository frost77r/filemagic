---
name: opt-c-loop79
description: 第 3 路本轮：修复 JWT 时间声明过期判断与显示
---

# 第 3 路第 37 轮：修复 JWT 时间声明处理

- 查看近期提交与 `docs/opt-c-loop78.md`：上一轮完善 ULID 生成器复制状态；本轮转向尚未近期处理的 JWT 解码器时间声明展示。
- 发现 `iat`、`nbf`、`exp` 先格式化成受本地语言/时区影响的字符串，再将 `exp` 字符串交给 `Date` 解析来判断是否过期。该往返解析不稳定，可能错误标红或漏标过期声明。
- 现在保留有效 `Date` 对象进行时间比较，仅在界面显示时本地化格式化；对无效数值/越界时间仍不显示。
- 修改 `src/app/jwt-decoder/page.tsx` 及本记录；不改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
