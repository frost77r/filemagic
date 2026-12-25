---
name: opt-c-loop87
description: 第 3 路本轮：修复正则测试器 Unicode 零宽全局匹配推进
---

# 第 3 路第 45 轮：修复正则测试器 Unicode 零宽匹配

- 查看最近提交及 `docs/opt-c-loop86.md`：上一轮修复 chmod 复制反馈竞态；本轮检查正则测试器匹配边界。
- 正则全局/粘性匹配遇到空字符串匹配时，旧逻辑固定将 `lastIndex` 加一 UTF-16 code unit。对于启用 `u` 或 `v` 标志、且当前字符是代理对时，这会将索引放到代理对中间，后续 `RegExp.exec()` 可能抛错并把合法模式误报为无效。
- 现在按 Unicode 模式识别高低代理项并整体跳过一个码点；非 Unicode 模式仍按 ECMAScript UTF-16 code unit 推进。保留已有匹配数与输入长度限制，不改共享注册/i18n。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
