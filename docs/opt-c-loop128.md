---
name: opt-c-loop128
description: 第 3 路本轮：JSON 转 CSV 区分数字与公式防护
---

# 第 3 路第 86 轮：JSON 转 CSV 保留负数类型

- 查看近期提交和 `docs/opt-c-loop127.md`，确认此前刚完善 ULID 复制按钮无障碍名称；本轮转查 JSON 转 CSV 导出的数据类型处理。
- CSV 导出为防止电子表格公式注入，会给以 `= + @ -` 开头的内容加单引号。原实现把这条规则应用到所有值，导致 JSON 数字 `-42` 也被改写为文本 `' -` 风格的单元格值，破坏负数的数值语义。现在只对 JSON 字符串做公式前缀防护；数值（含负数）保持原样，用户输入的危险字符串仍会被转义。
- 未修改共享注册/i18n 文件，未启动常驻服务、未部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
