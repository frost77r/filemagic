---
name: opt-c-loop88
description: 第 3 路本轮：强化 TOML 转 JSON 字符串控制字符校验
---

# 第 3 路第 46 轮：强化 TOML 字符串边界校验

- 查看最近提交与 `docs/opt-c-loop87.md`，上一轮修正正则测试器 Unicode 零宽匹配推进；本轮审查 TOML 转 JSON 转换器的字符串解析边界。
- TOML 单行字面字符串和多行字面字符串不得包含不允许的控制字符。此前解析器会把部分控制字符（包括 DEL）当作普通字符串内容接受，导致对无效 TOML 的静默接收。
- 增加单行/多行字面字符串控制字符校验；保留 TOML 允许的制表符和多行换行符。未触及共享注册/i18n。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
