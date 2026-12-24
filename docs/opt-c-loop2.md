# 第 3 路第 2 轮：输入规范化与示例状态复核

- 查看上一轮 `docs/opt-c-loop1.md` 和近期提交，避开已修复的 Docker 示例状态、Cron 过期结果、JWT 分段与 NumericDate 问题。
- IBAN 输入此前只移除普通空格，用户粘贴含制表符/换行的分组 IBAN 时会误判格式；现改为移除所有空白字符。IBAN 示例按钮此前替换输入却保留旧验证结果/复制反馈，现统一清除过期状态。
- 电话号码解析器的示例按钮同样会保留旧解析结果或错误/剪贴板反馈；现在替换输入时清理这些过期状态。
- 仅改动 `src/app/iban-validator/page.tsx`、`src/app/phone-number-parser/page.tsx` 及本记录；未改共享注册/i18n，未启动服务、部署或 push。
- `npx tsc --noEmit` 与 `git diff --check` 均通过。

Co-Authored-By: Claude Code <noreply@anthropic.com>
