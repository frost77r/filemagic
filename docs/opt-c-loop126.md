---
name: opt-c-loop126
description: 第 3 路本轮：随机端口复制按钮可访问名称
---

# 第 3 路第 84 轮：随机端口复制按钮可访问名称

- 查看最近提交和 `docs/opt-c-loop125.md`，确认 UUID 复制失败反馈已完善；本轮转查随机端口生成器。
- 每个端口的复制按钮原先只有相同的“Copy”文本，屏幕阅读器用户无法区分目标。现在为按钮增加包含协议与端口号的 aria-label，列表复制和既有复制反馈逻辑保持不变。
- 未修改共享注册/i18n 文件，未启动常驻服务、未部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
