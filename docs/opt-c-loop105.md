---
name: opt-c-loop105
description: 第 3 路本轮：JSON 转 CSV 安全导出与状态清理
---

# 第 3 路第 63 轮：JSON 转 CSV 安全导出与状态清理

- 查看最新提交与 `docs/opt-c-loop104.md`；上一轮处理 IPv4 转换器复制状态，本轮审查 JSON 转 CSV 导出边界。
- CSV 单元格对以空白后跟 `=`, `+`, `@`, `-` 开头的文本添加文本前缀，降低在电子表格中打开时的公式注入风险。
- 输入限制为 500,000 字符和 10,000 行，避免超大 JSON 造成页面卡顿；下载 Blob URL 延迟撤销。
- 复制/下载操作提示限时显示，输入变化清除提示，卸载时清理提示计时器并使待处理复制失效。

## 验证

- `npx tsc --noEmit` 通过。
- `git diff --check` 通过。
- 未修改共享注册/i18n，未启动常驻服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>
