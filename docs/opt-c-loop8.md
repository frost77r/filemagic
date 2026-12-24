# 第 3 路第 1 轮：XML 格式化器输出新鲜度

- 查看最近提交与 `docs/opt-c-loop7.md`，确认上一轮已处理 JSON 格式化器提示计时器，本轮推进到 XML 格式化器。
- XML 格式化器在生成输出后继续编辑输入或切换缩进选项时，页面仍保留旧格式化结果；用户可能复制或误以为结果对应当前输入。新增统一 `invalidate`，输入变化和缩进变化都会清空旧输出、错误及复制提示；Clear 仍保持完整清空。
- 本轮将运行 `npx tsc --noEmit` 与 `git diff --check`，随后 `git add -A` 并用中文提交。未改共享注册/i18n，未启动常驻服务、部署或 push。

Co-Authored-By: Claude Code <noreply@anthropic.com>
