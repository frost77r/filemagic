---
name: opt-c-loop111
description: 第 3 路本轮：SQL 格式化器多词子句修复
---

# 第 3 路第 69 轮：SQL 格式化器多词子句修复

- 查看最近提交与上一轮记录；上一轮为 JSON Formatter 下载流程补齐反馈和资源清理，本轮转向 SQL Formatter 的子句排版逻辑。
- 修复多词 SQL 子句识别的边界情况：当前词组的前一个关键词若已被换行/逗号等操作写入输出行，格式化器现在会从已输出行取回该词，避免拆分 `GROUP BY`、`ORDER BY`、`LEFT JOIN` 等组合子句。
- 本工具仍是保守文本格式化器，不承担 SQL 语法校验或数据库执行；未修改共享注册/i18n，未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit` 通过。
- `git diff --check` 通过。

Co-Authored-By: Claude Code <noreply@anthropic.com>
