---
name: opt-c-loop73
description: 第 3 路本轮：修复 CSV 转 JSON 对经典 Mac 换行的支持
---

# 第 3 路第 31 轮：兼容 CSV 的 CR 换行

- 查看近期提交和 `docs/opt-c-loop72.md`：上一轮处理文本与二进制转换器复制反馈竞态；本轮改查 CSV 转 JSON，不重复该问题。
- CSV 解析器此前支持 LF 与 CRLF，但会拒绝单独的 CR 行分隔符（经典 Mac 格式），造成部分有效 CSV 无法转换。本轮让引号字段之后及普通字段之外的 CR 都作为记录分隔符处理，同时将后随的 LF 一并消费；引号字段内部的换行内容仍原样保留。
- 修改 `src/app/csv-to-json/page.tsx`，未改共享注册/i18n；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
