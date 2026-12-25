---
name: opt-c-loop66
description: 第 3 路本轮：规范 Morse 编码空白与单词分隔
---

# 第 3 路第 24 轮：修正 Morse 编码中的空白分隔

- 回看最近提交与 `docs/opt-c-loop65.md`：上一轮修复随机端口生成器复制反馈过期；本轮改查 Morse 编码的文本空白处理，避免重复复制状态问题。
- 发现编码时每个普通空格都会输出一个 `/`，因此连续空格会生成连续分隔符，制表符/换行则被当作不支持字符显示替换标记。编码端现在按 Unicode 空白分隔单词，单词内部编码字符之间用空格，单词之间只用 ` / `，且首尾/空白输入规范化为空结果；与现有解码器的分隔规则一致。
- 仅修改 `src/app/morse-code-converter/page.tsx` 及本记录；未改共享注册/i18n，不启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`
- `git diff --check`

Co-Authored-By: Claude Code <noreply@anthropic.com>
