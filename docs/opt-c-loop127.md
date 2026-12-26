---
name: opt-c-loop127
description: 第 3 路本轮：ULID 复制按钮无障碍名称
---

# 第 3 路第 85 轮：ULID 复制按钮无障碍名称

- 查看近期 git log 和 `docs/opt-c-loop126.md`，确认随机端口工具已补齐每项复制按钮名称；本轮检查 ULID 工具相同交互。
- ULID 列表中每个单项按钮此前都只朗读“Copy”，增加“Copy ULID 序号”的 aria-label，让辅助技术用户能识别复制目标。整批复制按钮和既有复制状态逻辑不变。
- 未修改共享注册/i18n 文件，未启动常驻服务、未部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
