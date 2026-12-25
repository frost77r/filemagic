---
name: opt-c-loop78
description: 第 3 路本轮：修复 ULID 生成器复制反馈竞态
---

# 第 3 路第 36 轮：保护 ULID 生成器复制反馈

- 查看近期提交与 `docs/opt-c-loop77.md`：上一轮修复 URL 解析器的复制反馈竞态；本轮检查尚未处理的生成类工具，选择 ULID 生成器，避免重复最近已完成的工具。
- ULID 复制写入等待期间，用户可能修改数量、重新生成一批结果或连续点击另一项复制；旧 Promise 完成后原先仍会无条件写入“已复制”或失败提示，造成反馈与当前结果不一致。本轮为复制请求增加序号保护，数量变更和重新生成时使旧请求失效，并补充 Clipboard API 不可用检查。
- 修改 `src/app/ulid-generator/page.tsx` 及本记录；不改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
