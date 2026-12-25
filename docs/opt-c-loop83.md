---
name: opt-c-loop83
description: 第 3 路本轮：修复 User-Agent Parser 复制反馈竞态
---

# 第 3 路第 41 轮：保护 User-Agent Parser 复制结果

- 查看近期提交与 `docs/opt-c-loop82.md`：上一轮修复 Emoji Picker 复制反馈竞态；本轮选择近期较少触及的 User-Agent Parser。
- 复制结果等待剪贴板 Promise 时，用户可能替换 UA 样例或编辑文本；旧复制完成后会错误显示成功，并且复制的 JSON 对应旧输入。本轮为复制加请求序号，任何输入/样例/清空操作都会失效旧请求，同时处理 Clipboard API 缺失。
- 统一清理重复 Clear 控件，整理可读 JSX；保留既有 UA 启发式和非身份验证提示。
- 不改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
---
