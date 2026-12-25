---
name: opt-c-loop63
description: 第 3 路本轮：限制 Cron 字段输入复杂度并修正步长边界
---

# 第 3 路第 21 轮：完善 Cron 表达式输入边界

- 回看最近提交与 `docs/opt-c-loop62.md`：上一轮收紧 IPv4 子网前缀输入；本轮检查 Cron 生成器输入复杂度和字段范围，避免重复处理近期功能。
- Cron 字段此前无长度或逗号分段数量上限，且步长仅要求为正整数；现限制单字段最多 128 字符、最多 32 段，并限制生成器字段输入长度，避免异常长输入造成不必要的解析工作。
- 保留 Cron 常见步长语义（允许步长大于字段取值范围，例如 `*/60`），同时继续拒绝非正整数步长和不合法字段值。
- 仅修改 `src/app/crontab-generator/page.tsx` 及本记录；未改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
