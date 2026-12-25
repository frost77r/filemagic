---
name: opt-c-loop30
description: 第 3 路第 12 轮：SQL 格式化器输入边界与 URL 转换复制状态
---

# 第 3 路第 12 轮：SQL 格式化器输入边界与 URL 转换复制状态

- 回看最新提交 `98440e8` 与 `docs/opt-c-loop29.md`，上一轮已完善 XML 格式化器输入长度提示；本轮继续检查相邻的文本转换工具，未重复已完成的 JSON/XML/TOML 边界工作。
- SQL 格式化器的格式化逻辑虽限制输入为 200,000 字符，但文本框没有硬上限或实时计数，超限内容只能点击格式化后才报错。本轮为 SQL 输入增加 `maxLength` 与字符数提示，并将长度常量复用到防御性校验。
- URL 编码/解码器在已有复制状态下重新转换、切换模式或交换输入时，可能继续显示旧的“已复制”状态；本轮在这些操作开始时清除复制状态，避免反馈与当前结果不一致。
- 未修改共享注册/i18n 文件；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

## 变更文件

- `src/app/sql-formatter/page.tsx`
- `src/app/url-encoder-decoder/page.tsx`
- `docs/opt-c-loop30.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>
