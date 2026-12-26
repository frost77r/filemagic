---
name: opt-c-loop100
description: 第 3 路本轮：颜色转换器支持短 HEX 并明确显示无效输入
---

# 第 3 路第 58 轮：颜色转换器支持短 HEX 并明确显示无效输入

- 回顾最近提交与 `docs/opt-c-loop99.md`；上一轮为 ULID 增加了可读时间戳。本轮继续检查颜色转换器输入边界。
- HEX 解析只接受 6 位数字，但常见的 CSS 三位简写（例如 `#f0a`）也是有效颜色。输入无效 HEX 时页面保留上次成功解析的 RGB/HSL 值，却没有提示输入当前无效，容易造成用户误判。
- 支持 3 位简写并扩展为对应 6 位通道值；输入不合法时给 HEX 控件增加无效状态和说明，保留最近有效颜色，供用户继续编辑或从 RGB/HSL 恢复。

## 验证

- `npx tsc --noEmit`
- `git diff --check`
- 未修改共享注册/i18n，未启动常驻服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>
