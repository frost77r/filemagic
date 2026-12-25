---
name: opt-c-loop68
description: 第 3 路本轮：完善文本大小写转换器的 Unicode 与复制交互
---

# 第 3 路第 26 轮：完善文本大小写转换器

- 回看近期提交与 `docs/opt-c-loop67.md`：上一轮处理 Unicode 转换器复制反馈过期；本轮转查文本大小写转换器，未重复同一工具问题。
- 标题大小写、句子大小写、slug 与 dot 转换原先主要按 ASCII 处理，导致中文等 Unicode 字母/数字被剔除或无法识别。改用 Unicode 属性字符规则保留各语言字符，并改善带撇号词语与句首判断。
- 修复转换结果复制提示的异步竞态：输入变化和新复制使旧请求失效；复制反馈计时器会在下一次复制/编辑时取消。复制按钮增加键盘焦点可见状态和标签。
- 仅修改 `src/app/text-case-converter/page.tsx` 及本记录；未改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
