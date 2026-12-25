---
name: opt-c-loop80
description: 第 3 路本轮：让 Unix 时间戳转换结果明确标注 UTC 时区
---

# 第 3 路第 38 轮：时间戳转换结果标注时区

- 回看近期提交与 `docs/opt-c-loop79.md`：上一轮修复 JWT `exp` 判断对本地化时间字符串的依赖；本轮检查时间戳转换器的显示语义。
- 发现秒/毫秒时间戳转换后输出 `YYYY-MM-DD HH:mm:ss`，但其值来自 `toISOString()`（UTC），却没有时区标识，容易被误读为浏览器本地时间。现输出完整 ISO 8601 UTC 字符串（包含 `Z`），复制结果也保留明确时区。
- 不改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
