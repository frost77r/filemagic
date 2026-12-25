---
name: opt-c-loop89
description: 第 3 路本轮：修正 TOML 日期校验在年份 0000–0099 的边界
---

# 第 3 路第 47 轮：修正 TOML 日期边界校验

- 查看最近提交与 `docs/opt-c-loop88.md`；上一轮补齐字面字符串控制字符校验，本轮继续审查 TOML 日期解析边界。
- 原日期校验使用 `Date.UTC(year, month, 0)` 求每月天数。JavaScript 会把 0–99 年映射到 1900–1999，导致低年份闰年规则错判（例如 `0004-02-29`）。
- 改为按公历闰年规则和月份天数校验，不再依赖 `Date.UTC` 的特殊年份映射；维持其他 TOML 日期/时间行为。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
