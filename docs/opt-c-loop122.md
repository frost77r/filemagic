---
name: opt-c-loop122
description: 第 3 路本轮：IBAN 复制异步结果竞态保护
---

# 第 3 路第 80 轮：IBAN 复制异步结果竞态保护

- 查看近期提交与 `docs/opt-c-loop121.md`，确认上一轮处理 MAC 地址生成器卸载时的复制 Promise 状态更新，本轮检查 IBAN 校验器的复制反馈。
- 为 IBAN 复制增加请求序号：输入、校验结果、示例、清空或语言改变时使旧请求失效，避免稍后完成的剪贴板 Promise 覆盖新界面状态或显示旧语言提示；卸载时也使请求失效。
- 未修改共享注册/i18n文件，未启动常驻服务、部署或 push。

## 验证

- 待执行 `npx tsc --noEmit` 与 `git diff --check`。
- 按本轮要求执行 `git add -A` 并提交。

Co-Authored-By: Claude Code <noreply@anthropic.com>
