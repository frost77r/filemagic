---
name: opt-c-loop48
description: 第 3 路第 30 轮：密码生成器长度下限校验
---

# 第 3 路第 30 轮：密码生成器长度下限校验

- 回看 `docs/opt-c-loop47.md` 与近期提交，避开已处理的图片转换、Crontab、进制转换、文本去重、Morse 和复制状态问题，本轮检查密码生成器的输入边界。
- 密码模式的输入控件声明最小长度为 8，但手动输入负数、0 或非数字后，生成逻辑此前只按字符集数量兜底，可能生成短至 4 个字符的密码，违背界面约束与用户预期。
- 生成时统一将密码长度限制在 8 至 128 之间；字符集覆盖逻辑保持不变，仍确保每个启用的字符组至少出现一次。
- 未修改共享注册/i18n 文件；未启动常驻服务、部署或 push。

## 验证

- `npx tsc --noEmit`：通过
- `git diff --check`：通过

## 变更文件

- `src/app/password-generator/page.tsx`
- `docs/opt-c-loop48.md`

Co-Authored-By: Claude Code <noreply@anthropic.com>
